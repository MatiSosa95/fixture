from flask import Flask, redirect, url_for
from flask_login import LoginManager
from routes.api_routes import api_bp
from routes.auth_route import auth_bp
from models.db import db
from models.users import Users
from config.config import DATABASE_CONNECTION_URI
from routes.players_routes import players_bp
from routes.matches_routes import matches_bp
from routes.stats_routes import stats_bp
from data_base import create_database_futdata
def create_database():
    create_database_futdata()
    
    return app

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = DATABASE_CONNECTION_URI
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

login_manager = LoginManager()
login_manager.init_app(app)
login_manager.login_view = "auth_bp.login"
login_manager.login_message = "Por favor inicia sesion de login"
login_manager.login_message_category = "error"

app.register_blueprint(auth_bp)
app.register_blueprint(players_bp)
app.register_blueprint(matches_bp)
app.register_blueprint(stats_bp)
app.register_blueprint(api_bp)

@login_manager.user_loader
def load_user(user_id):
    return Users.query.get(int(user_id))

@app.route('/')
def index():
    return redirect('/login')

with app.app_context():
    db.create_all()

    if not Users.query.filter_by(name="superadmin").first():
        superadmin = Users(
            name="superadmin",
            email="superadmin@superadmin.com",
            type="superadmin",
        )
        superadmin.set_password("superadmin123")
        db.session.add(superadmin)

        admin = Users(
            name="admin",
            email="admin@admin.com",
            type="admin",
        )
        admin.set_password("admin123")
        db.session.add(admin)

        user = Users(
            name="user",
            email="user@user.com",
            type="user",
        )
        user.set_password("user123")
        db.session.add(user)

        db.session.commit()
        print("Ejmplo de superadmin, admin y user completos")

if __name__ == "__main__":
     app.run(debug=True)
