#!/usr/bin/env python3
"""
Script to run the FastAPI application for Operation Iron Foundation
"""

import subprocess
import sys


def main():
    print("Starting Operation Iron Foundation FastAPI server...")
    print("This will run the FastAPI app with Jinja2 templates.")

    try:
        # Run the FastAPI app using uvicorn
        subprocess.run(
            [
                sys.executable,
                "-m",
                "uvicorn",
                "app.main:app",
                "--host",
                "0.0.0.0",
                "--port",
                "8008",
                "--reload",
            ],
            check=True,
        )
    except subprocess.CalledProcessError as e:
        print(f"Failed to start the server: {e}")
        sys.exit(1)
    except KeyboardInterrupt:
        print("\nServer stopped.")


if __name__ == "__main__":
    main()
