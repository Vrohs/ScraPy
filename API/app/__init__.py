# app/__init__.py
from .main import app  # Re-exports the FastAPI instance

__version__ = "0.1.0"  # Optional: Package version
__all__ = ["app"]  # Optional: Explicitly lists what's exported