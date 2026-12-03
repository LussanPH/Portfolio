"""Função serverless (Vercel) que envia a mensagem do formulário por e-mail.

Variáveis de ambiente:
    RESEND_API_KEY    chave da API do Resend
    CONTACT_TO_EMAIL  e-mail que recebe as mensagens
"""

import html
import json
import logging
import os
import re
from http.server import BaseHTTPRequestHandler

import resend

logger = logging.getLogger(__name__)

SENDER = "Portfólio <onboarding@resend.dev>"
MAX_BODY_BYTES = 32_000
MIN_FILL_MS = 3000
# Mesmas regras de src/lib/validate.js: altere os dois juntos.
EMAIL_RE = re.compile(r"^[^@\s<>,;]+@[^@\s<>,;]+\.[^@\s<>,;]+$")


def _text(data: dict, key: str) -> str:
    value = data.get(key, "")
    return value.strip() if isinstance(value, str) else ""


def _one_line(value: str) -> str:
    return " ".join(value.split())


def validate_payload(data: dict) -> dict[str, str]:
    """Devolve {campo: motivo}. Dicionário vazio significa dados válidos."""
    errors = {}

    if not 2 <= len(_text(data, "name")) <= 100:
        errors["name"] = "invalid"

    email = _text(data, "email")
    if len(email) > 254 or not EMAIL_RE.match(email):
        errors["email"] = "invalid"

    if len(_text(data, "subject")) > 150:
        errors["subject"] = "invalid"

    if not 10 <= len(_text(data, "message")) <= 5000:
        errors["message"] = "invalid"

    # Anti-spam: campo invisível preenchido ou envio rápido demais.
    elapsed = data.get("elapsedMs")
    if data.get("website"):
        errors["spam"] = "honeypot"
    elif not isinstance(elapsed, (int, float)) or elapsed < MIN_FILL_MS:
        errors["spam"] = "too_fast"

    return errors


def build_email(data: dict, recipient: str) -> dict:
    name = _one_line(_text(data, "name"))
    email = _text(data, "email")
    subject = _one_line(_text(data, "subject")) or f"Mensagem de {name}"
    message = _text(data, "message")

    return {
        "from": SENDER,
        "to": [recipient],
        "reply_to": email,
        "subject": f"[Portfólio] {subject}",
        "text": f"De: {name} <{email}>\n\n{message}",
        "html": (
            f"<p><strong>De:</strong> {html.escape(name)} &lt;{html.escape(email)}&gt;</p>"
            f'<p style="white-space:pre-wrap">{html.escape(message)}</p>'
        ),
    }


def process(raw_body: bytes) -> tuple[int, dict]:
    """Recebe o corpo da requisição e devolve (status HTTP, resposta JSON)."""
    try:
        data = json.loads(raw_body)
    except (ValueError, RecursionError):
        return 400, {"errors": {"body": "invalid_json"}}
    if not isinstance(data, dict):
        return 400, {"errors": {"body": "invalid_json"}}

    errors = validate_payload(data)
    if errors:
        return 400, {"errors": errors}

    api_key = os.environ.get("RESEND_API_KEY")
    recipient = os.environ.get("CONTACT_TO_EMAIL")
    if not api_key or not recipient:
        logger.error("RESEND_API_KEY ou CONTACT_TO_EMAIL não configurada")
        return 500, {"error": "send_failed"}

    try:
        resend.api_key = api_key
        resend.Emails.send(build_email(data, recipient))
    except Exception:  # o detalhe vai só para o log, nunca para o visitante
        logger.exception("Falha ao enviar pelo Resend")
        return 500, {"error": "send_failed"}

    return 200, {"ok": True}


class handler(BaseHTTPRequestHandler):
    def do_POST(self):
        # Exigir JSON impede envio por formulários HTML de outros sites.
        content_type = self.headers.get("Content-Type", "").split(";")[0].strip().lower()
        if content_type != "application/json":
            return self._reply(415, {"error": "unsupported_media_type"})

        try:
            length = int(self.headers.get("Content-Length", 0))
        except ValueError:
            return self._reply(400, {"errors": {"body": "invalid_length"}})
        if not 0 < length <= MAX_BODY_BYTES:
            return self._reply(413 if length > 0 else 400, {"errors": {"body": "invalid_length"}})

        self._reply(*process(self.rfile.read(length)))

    def do_GET(self):
        self._reply(405, {"error": "method_not_allowed"}, {"Allow": "POST"})

    do_PUT = do_PATCH = do_DELETE = do_GET

    def _reply(self, status: int, payload: dict, headers: dict | None = None):
        body = json.dumps(payload).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        for key, value in (headers or {}).items():
            self.send_header(key, value)
        self.end_headers()
        self.wfile.write(body)
