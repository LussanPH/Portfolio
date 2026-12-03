"""Testes da função de contato. Nenhum deles acessa a rede.

    uv run --with pytest --with "resend>=2,<3" pytest tests/
"""

import json
import sys
import threading
import urllib.error
import urllib.request
from http.server import HTTPServer
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "api"))

import contact  # noqa: E402


def payload(**changes):
    data = {
        "name": "Maria Silva",
        "email": "maria@example.com",
        "subject": "Vaga",
        "message": "Olá! Gostaria de conversar sobre uma vaga.",
        "website": "",
        "elapsedMs": 8000,
    }
    data.update(changes)
    return data


@pytest.fixture
def sent(monkeypatch):
    """Configura o ambiente e captura os e-mails em vez de enviá-los."""
    outbox = []
    monkeypatch.setenv("RESEND_API_KEY", "re_test")
    monkeypatch.setenv("CONTACT_TO_EMAIL", "dono@example.com")
    monkeypatch.setattr(contact.resend.Emails, "send", outbox.append)
    return outbox


def test_valid_payload_has_no_errors():
    assert contact.validate_payload(payload()) == {}


def test_subject_is_optional():
    assert contact.validate_payload(payload(subject="")) == {}


@pytest.mark.parametrize(
    "field, value",
    [
        ("name", ""),
        ("name", " a "),
        ("name", "a" * 101),
        ("name", 123),
        ("email", "sem-arroba"),
        ("email", "a@b"),
        ("email", "a@b.com, outro@c.com"),
        ("email", "a" * 250 + "@b.com"),
        ("subject", "a" * 151),
        ("message", "curta"),
        ("message", "a" * 5001),
    ],
)
def test_invalid_field(field, value):
    assert field in contact.validate_payload(payload(**{field: value}))


def test_honeypot_is_rejected():
    assert contact.validate_payload(payload(website="http://spam"))["spam"] == "honeypot"


@pytest.mark.parametrize("elapsed", [0, 2999, None, "5000"])
def test_too_fast_or_missing_timing_is_rejected(elapsed):
    assert contact.validate_payload(payload(elapsedMs=elapsed))["spam"] == "too_fast"


def test_successful_send(sent):
    assert contact.process(json.dumps(payload()).encode()) == (200, {"ok": True})
    (email,) = sent
    assert email["to"] == ["dono@example.com"]
    assert email["reply_to"] == "maria@example.com"
    assert email["subject"] == "[Portfólio] Vaga"


def test_html_is_escaped_and_subject_stays_on_one_line(sent):
    data = payload(subject="linha1\r\nBcc: x@y.com", message="<script>alert(1)</script>")
    contact.process(json.dumps(data).encode())
    (email,) = sent
    assert "<script>" not in email["html"]
    assert "&lt;script&gt;" in email["html"]
    assert "\n" not in email["subject"] and "\r" not in email["subject"]


@pytest.mark.parametrize("body", [b"not json", b"[1, 2]", b"\xff\xfe"])
def test_bad_body(body, sent):
    status, _ = contact.process(body)
    assert status == 400
    assert sent == []


def test_missing_configuration(monkeypatch):
    monkeypatch.delenv("RESEND_API_KEY", raising=False)
    monkeypatch.delenv("CONTACT_TO_EMAIL", raising=False)
    assert contact.process(json.dumps(payload()).encode()) == (500, {"error": "send_failed"})


def test_provider_error_is_not_leaked(sent, monkeypatch):
    def boom(_):
        raise RuntimeError("detalhe secreto")

    monkeypatch.setattr(contact.resend.Emails, "send", boom)
    status, response = contact.process(json.dumps(payload()).encode())
    assert status == 500
    assert "secreto" not in json.dumps(response)


@pytest.fixture
def server():
    httpd = HTTPServer(("127.0.0.1", 0), contact.handler)
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()
    yield f"http://127.0.0.1:{httpd.server_port}/api/contact"
    httpd.shutdown()
    httpd.server_close()


def call(url, method="POST", body=None, content_type="application/json"):
    request = urllib.request.Request(url, data=body, method=method)
    if body is not None:
        request.add_header("Content-Type", content_type)
    try:
        with urllib.request.urlopen(request) as response:
            return response.status
    except urllib.error.HTTPError as error:
        return error.code


def test_http_handler(server, sent):
    body = json.dumps(payload()).encode()
    assert call(server, body=body) == 200
    assert call(server, method="GET") == 405
    assert call(server, body=body, content_type="text/plain") == 415
    assert len(sent) == 1
