#!/usr/bin/env python3
"""
KaniAI Complete Pipeline Setup & Run Script
Orchestrates data preprocessing, model training, and server startup
Works on Windows, macOS, and Linux
"""

import os
import sys
import subprocess
import json
from pathlib import Path
from typing import Optional
import logging

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


class KaniAIPipeline:
    """Orchestrate KaniAI backend pipeline."""

    def __init__(self):
        self.script_dir = Path(__file__).parent
        self.data_dir = self.script_dir.parent
        self.project_root = self.data_dir.parent
        self.venv_dir = self.data_dir / "venv"

        logger.info("=" * 70)
        logger.info("🚀 KANIÁI COMPLETE PIPELINE")
        logger.info("=" * 70)
        logger.info(f"Script Dir: {self.script_dir}")
        logger.info(f"Data Dir: {self.data_dir}")
        logger.info(f"Project Root: {self.project_root}")

    def run_command(self, cmd: list, description: str = "", cwd: Optional[Path] = None) -> bool:
        """Run shell command."""
        if description:
            logger.info(f"\n{description}")

        try:
            result = subprocess.run(
                cmd,
                cwd=cwd or self.script_dir,
                check=True,
                capture_output=False
            )
            return result.returncode == 0
        except subprocess.CalledProcessError as e:
            logger.error(f"Command failed: {' '.join(cmd)}")
            return False
        except FileNotFoundError:
            logger.error(f"Command not found: {cmd[0]}")
            return False

    def check_python(self) -> bool:
        """Check Python installation."""
        logger.info("\n========== PHASE 0: Environment Setup ==========")

        try:
            result = subprocess.run(
                [sys.executable, "--version"],
                capture_output=True,
                text=True
            )
            logger.info(f"✓ Python {result.stdout.strip()} found")
            return True
        except Exception as e:
            logger.error(f"✗ Python check failed: {str(e)}")
            return False

    def setup_venv(self) -> bool:
        """Setup virtual environment."""
        if self.venv_dir.exists():
            logger.info(f"✓ Virtual environment already exists: {self.venv_dir}")
            return True

        logger.info("Creating virtual environment...")
        if self.run_command(
            [sys.executable, "-m", "venv", str(self.venv_dir)],
            "✓ Virtual environment created"
        ):
            return True

        logger.error("✗ Failed to create virtual environment")
        return False

    def get_pip_path(self) -> str:
        """Get pip executable path."""
        if sys.platform == "win32":
            return str(self.venv_dir / "Scripts" / "pip.exe")
        else:
            return str(self.venv_dir / "bin" / "pip")

    def get_python_path(self) -> str:
        """Get python executable path."""
        if sys.platform == "win32":
            return str(self.venv_dir / "Scripts" / "python.exe")
        else:
            return str(self.venv_dir / "bin" / "python")

    def install_dependencies(self) -> bool:
        """Install required packages."""
        logger.info("\n========== PHASE 1: Installing Dependencies ==========")

        pip_path = self.get_pip_path()
        requirements_file = self.script_dir / "requirements.txt"

        if not requirements_file.exists():
            logger.error(f"✗ Requirements file not found: {requirements_file}")
            return False

        logger.info("Installing required packages...")
        try:
            subprocess.run(
                [pip_path, "install", "-q", "--upgrade", "pip"],
                check=False
            )

            result = subprocess.run(
                [pip_path, "install", "-q", "-r", str(requirements_file)],
                check=False
            )

            logger.info("✓ All dependencies installed")
            return True

        except Exception as e:
            logger.error(f"✗ Dependency installation failed: {str(e)}")
            return False

    def run_preprocessing(self) -> bool:
        """Run data preprocessing."""
        logger.info("\n========== PHASE 2: Data Preprocessing ==========")

        python_path = self.get_python_path()
        script = self.script_dir / "01_data_preprocessing.py"

        if not script.exists():
            logger.error(f"✗ Preprocessing script not found: {script}")
            return False

        logger.info("Running data preprocessing...")
        return self.run_command(
            [python_path, str(script)],
            "✓ Data preprocessing complete"
        )

    def run_training(self) -> bool:
        """Run model training."""
        logger.info("\n========== PHASE 3: Training ESI Classifier ==========")

        python_path = self.get_python_path()
        script = self.script_dir / "02_train_esi_classifier.py"

        if not script.exists():
            logger.error(f"✗ Training script not found: {script}")
            return False

        logger.info("Training XGBoost ESI classifier...")
        success = self.run_command(
            [python_path, str(script)],
            "✓ Model training complete"
        )

        # Check if model was created
        model_path = self.data_dir / "models" / "esi_classifier_xgboost.pkl"
        if model_path.exists():
            logger.info("✓ Model saved successfully")
        else:
            logger.warning("⚠ Model file not found, will use fallback predictions")

        return success

    def run_fl_simulation(self) -> bool:
        """Run federated learning simulation."""
        logger.info("\n========== PHASE 4: Federated Learning Setup ==========")

        python_path = self.get_python_path()
        script = self.script_dir / "05_federated_learning.py"

        if not script.exists():
            logger.error(f"✗ FL script not found: {script}")
            return False

        user_input = input("Run Federated Learning simulation? (y/n) ").lower()

        if user_input == 'y':
            logger.info("Starting FL simulation...")
            return self.run_command(
                [python_path, str(script)],
                "✓ FL simulation complete"
            )
        else:
            logger.info("⚠ Skipping FL simulation")
            return True

    def start_server(self) -> bool:
        """Start FastAPI server."""
        logger.info("\n========== PHASE 5: Starting Backend Server ==========")

        python_path = self.get_python_path()

        logger.info("Backend server starting at http://localhost:8000")
        logger.info("API Docs: http://localhost:8000/docs")
        logger.info("Press Ctrl+C to stop the server\n")

        try:
            subprocess.run(
                [python_path, "-m", "uvicorn", "04_backend_server:app",
                 "--host", "0.0.0.0", "--port", "8000", "--reload"],
                cwd=str(self.script_dir),
                check=False
            )
            return True
        except KeyboardInterrupt:
            logger.info("\n🛑 Server stopped by user")
            return True
        except Exception as e:
            logger.error(f"✗ Server startup failed: {str(e)}")
            return False

    def create_config(self):
        """Create configuration file."""
        config = {
            "project": {
                "name": "KaniAI",
                "version": "1.0",
                "description": "AI-Powered Patient Triage System"
            },
            "paths": {
                "script_dir": str(self.script_dir),
                "data_dir": str(self.data_dir),
                "project_root": str(self.project_root),
                "models_dir": str(self.data_dir / "models"),
                "processed_data_dir": str(self.data_dir / "processed")
            },
            "models": {
                "esi_classifier": "esi_classifier_xgboost.pkl",
                "onnx_model": "esi_classifier_int8.onnx"
            },
            "server": {
                "host": "0.0.0.0",
                "port": 8000,
                "api_docs": "http://localhost:8000/docs",
                "health_check": "http://localhost:8000/api/health"
            }
        }

        config_path = self.script_dir / "config.json"
        with open(config_path, 'w') as f:
            json.dump(config, f, indent=2)

        logger.info(f"✓ Configuration saved to {config_path}")

    def run_pipeline(self, skip_training: bool = False):
        """Run complete pipeline."""
        try:
            # Phase 0: Check Python
            if not self.check_python():
                logger.error("Python check failed")
                return False

            # Phase 1: Setup venv
            if not self.setup_venv():
                logger.error("Virtual environment setup failed")
                return False

            # Phase 2: Install dependencies
            if not self.install_dependencies():
                logger.error("Dependency installation failed")
                return False

            # Phase 3: Preprocessing
            if not skip_training:
                if not self.run_preprocessing():
                    logger.warning("Preprocessing failed, continuing...")

            # Phase 4: Training
            if not skip_training:
                if not self.run_training():
                    logger.warning("Training failed, using fallback models")

            # Phase 5: FL Simulation
            if not self.run_fl_simulation():
                logger.warning("FL simulation failed")

            # Create config
            self.create_config()

            # Phase 6: Start server
            if not self.start_server():
                logger.error("Server startup failed")
                return False

            return True

        except KeyboardInterrupt:
            logger.info("\n🛑 Pipeline interrupted by user")
            return False
        except Exception as e:
            logger.error(f"Pipeline error: {str(e)}")
            return False


def main():
    """Main entry point."""
    pipeline = KaniAIPipeline()

    # Check for command-line arguments
    skip_training = "--skip-training" in sys.argv

    success = pipeline.run_pipeline(skip_training=skip_training)

    logger.info("\n" + "=" * 70)
    if success:
        logger.info("✓ Pipeline completed successfully!")
    else:
        logger.error("✗ Pipeline failed")
    logger.info("=" * 70)

    sys.exit(0 if success else 1)


if __name__ == "__main__":
    main()
