# File: migrate_user_fields.py
"""
Database migration script to add status and role columns to User model
"""
import os
import sys
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from flask import Flask
from db import db, init_db
from models import User
from sqlalchemy import text, inspect
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def create_app():
    """Create Flask app for migration"""
    app = Flask(__name__)
    
    # Your database configuration (update the path if needed)
    db_path = os.path.join(os.path.dirname(__file__), 'resume_builder.db')
    app.config['SQLALCHEMY_DATABASE_URI'] = f'sqlite:///{db_path}'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    
    # Initialize database
    init_db(app)
    return app

def table_exists(engine, table_name):
    """Check if a table exists"""
    inspector = inspect(engine)
    return table_name in inspector.get_table_names()

def column_exists(engine, table_name, column_name):
    """Check if a column exists in a table"""
    if not table_exists(engine, table_name):
        return False
    
    inspector = inspect(engine)
    columns = [col['name'] for col in inspector.get_columns(table_name)]
    return column_name in columns

def run_migration():
    """Run the migration to add new columns"""
    app = create_app()
    
    with app.app_context():
        try:
            logger.info("🚀 Starting User table migration...")
            
            # Check if users table exists, if not create all tables
            if not table_exists(db.engine, 'users'):
                logger.info("📋 Users table doesn't exist. Creating all tables...")
                db.create_all()
                logger.info("✅ All tables created successfully!")
                
                # After creating tables, set first user as admin
                logger.info("🔧 Setting up initial admin user...")
                first_user = User.query.first()
                if first_user:
                    first_user.role = 'admin'
                    first_user.status = 'active'
                    db.session.commit()
                    logger.info(f"✅ First user '{first_user.username}' set as admin")
                
                logger.info("🎉 Initial setup completed successfully!")
                return
            
            logger.info("📊 Users table exists. Checking for new columns...")
            
            # Check and add columns one by one
            migrations_needed = []
            
            # Check status column
            if not column_exists(db.engine, 'users', 'status'):
                migrations_needed.append(('status', "ALTER TABLE users ADD COLUMN status VARCHAR(20) DEFAULT 'active' NOT NULL"))
            
            # Check role column  
            if not column_exists(db.engine, 'users', 'role'):
                migrations_needed.append(('role', "ALTER TABLE users ADD COLUMN role VARCHAR(20) DEFAULT 'user' NOT NULL"))
            
            # Check blocked_at column
            if not column_exists(db.engine, 'users', 'blocked_at'):
                migrations_needed.append(('blocked_at', "ALTER TABLE users ADD COLUMN blocked_at DATETIME"))
            
            # Check blocked_reason column
            if not column_exists(db.engine, 'users', 'blocked_reason'):
                migrations_needed.append(('blocked_reason', "ALTER TABLE users ADD COLUMN blocked_reason VARCHAR(255)"))
            
            # Check last_login column
            if not column_exists(db.engine, 'users', 'last_login'):
                migrations_needed.append(('last_login', "ALTER TABLE users ADD COLUMN last_login DATETIME"))
            
            if not migrations_needed:
                logger.info("ℹ️ All columns already exist. No migration needed.")
                return
            
            # Run migrations
            logger.info(f"🔄 Running {len(migrations_needed)} migrations...")
            
            for column_name, sql_command in migrations_needed:
                logger.info(f"➕ Adding '{column_name}' column...")
                try:
                    db.engine.execute(text(sql_command))
                    logger.info(f"✅ {column_name} column added successfully")
                except Exception as e:
                    logger.error(f"❌ Failed to add {column_name} column: {e}")
                    raise e
            
            # Update existing users with default values
            logger.info("🔄 Updating existing users with default values...")
            
            try:
                # Count existing users
                user_count = db.session.execute(text("SELECT COUNT(*) FROM users")).scalar()
                logger.info(f"📊 Found {user_count} existing users")
                
                if user_count > 0:
                    # Update status for users who might have NULL values
                    db.session.execute(text("""
                        UPDATE users 
                        SET status = 'active' 
                        WHERE status IS NULL OR status = ''
                    """))
                    
                    # Update role for users who might have NULL values
                    db.session.execute(text("""
                        UPDATE users 
                        SET role = 'user' 
                        WHERE role IS NULL OR role = ''
                    """))
                    
                    # Make the first user an admin (optional)
                    first_user_result = db.session.execute(text("SELECT id, username FROM users ORDER BY id LIMIT 1")).fetchone()
                    if first_user_result:
                        user_id, username = first_user_result
                        logger.info(f"🔧 Making first user '{username}' an admin...")
                        db.session.execute(text(f"UPDATE users SET role = 'admin' WHERE id = {user_id}"))
                        logger.info("✅ First user promoted to admin")
                
                # Commit all changes
                db.session.commit()
                logger.info("✅ All user updates completed successfully")
                
            except Exception as e:
                logger.error(f"❌ Error updating existing users: {e}")
                db.session.rollback()
                raise e
            
            # Verify the migration
            logger.info("🔍 Verifying migration...")
            inspector = inspect(db.engine)
            columns = [col['name'] for col in inspector.get_columns('users')]
            logger.info(f"📋 Current User table columns: {columns}")
            
            # Check if all required columns exist
            required_columns = ['status', 'role', 'blocked_at', 'blocked_reason', 'last_login']
            missing_columns = [col for col in required_columns if col not in columns]
            
            if missing_columns:
                logger.warning(f"⚠️ Some columns are still missing: {missing_columns}")
            else:
                logger.info("✅ All required columns are present")
            
            logger.info("🎉 Migration completed successfully!")
            logger.info("📊 New User model structure:")
            logger.info("   - status: 'active', 'inactive', 'blocked'")
            logger.info("   - role: 'admin', 'user'")
            logger.info("   - blocked_at: DateTime (when user was blocked)")
            logger.info("   - blocked_reason: String (reason for blocking)")
            logger.info("   - last_login: DateTime (last login timestamp)")
            
        except Exception as e:
            logger.error(f"❌ Migration failed: {str(e)}")
            logger.error(f"❌ Error type: {type(e).__name__}")
            db.session.rollback()
            raise e

if __name__ == "__main__":
    try:
        run_migration()
        print("\n🎉 Migration completed successfully!")
        print("You can now restart your Flask application.")
    except Exception as e:
        print(f"\n❌ Migration failed: {e}")
        print("Please check the error above and fix any issues.")
        sys.exit(1)
