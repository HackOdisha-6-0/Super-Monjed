"""Pytest configuration.

The files below are live-integration scripts: they call OpenAI / external
risk-data APIs at import time, so they need network access and API keys.
They are skipped from default collection; run them manually, e.g.
`python app/test_ai_integration.py`, with real credentials configured.
"""

collect_ignore = [
    "app/test_ai_integration.py",
    "app/test_complete_monjed_flow.py",
    "app/test_complete_monjed_high_risk.py",
    "app/routers/test_ui.py",  # FastAPI router module, not a test
]


import os
import socket

import pytest

# Tests that call live external services (USGS, NASA POWER, OpenAI).
_LIVE_NETWORK_TESTS = (
    "test_intelligence_layer.py",
    "test_real_production_earthquake_pipeline.py",
    "test_real_production_pipeline.py",
)


def _online() -> bool:
    try:
        socket.getaddrinfo("earthquake.usgs.gov", 443)
        return True
    except OSError:
        return False


def pytest_collection_modifyitems(config, items):
    """Skip live-service tests when offline or when OPENAI_API_KEY is unset."""
    online = _online()
    has_key = bool(os.getenv("OPENAI_API_KEY"))
    for item in items:
        name = os.path.basename(str(item.fspath))
        if name not in _LIVE_NETWORK_TESTS:
            continue
        if not online:
            item.add_marker(pytest.mark.skip(reason="requires network access"))
        elif name.startswith("test_real_production") and not has_key:
            item.add_marker(pytest.mark.skip(reason="requires OPENAI_API_KEY"))
