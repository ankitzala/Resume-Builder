import logging
import traceback
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy.exc import OperationalError, SQLAlchemyError
# ADD: flask_migrate
from flask_migrate import Migrate  

# Initialize logger
logger = logging.getLogger(__name__)

# SQLAlchemy instance
db = SQLAlchemy()

# ADD: Migrate instance
migrate = Migrate()  

def init_db(app):
    try:
        # Initialize SQLAlchemy with the Flask app
        db.init_app(app)

        # ADD: bind Migrate with app + db
        migrate.init_app(app, db)

        with app.app_context():
            # Use absolute imports to avoid relative import errors
            from models import User, Resume

            # Create tables
            db.create_all()
            logger.info("✅ Database connected and tables created successfully.")

            # Log table names
            table_names = db.metadata.tables.keys()
            logger.info(f"📊 Created tables: {', '.join(table_names)}")

    except OperationalError as e:
        logger.error("❌ Database connection failed!")
        logger.error(f"Error: {str(e)}")
        logger.error(traceback.format_exc())
        raise
    except ImportError as e:
        logger.error("❌ Failed to import models!")
        logger.error(f"Error: {str(e)}")
        logger.error(traceback.format_exc())
        raise
    except SQLAlchemyError as e:
        logger.error("❌ Database operation failed!")
        logger.error(f"Error: {str(e)}")
        logger.error(traceback.format_exc())
        raise
    except Exception as e:
        logger.error("❌ Unexpected error initializing the database")
        logger.error(f"Error: {str(e)}")
        logger.error(traceback.format_exc())
        raise
