# BackEnd/routes/players_routes.py
from flask import Blueprint, request, jsonify
from models.player import Player   # Ajusta la ruta según donde tengas la clase
from auth.auth import admin_required, roles_required   # Tus decoradores de autenticación

players_bp = Blueprint('players', __name__)

# ==================== READ ALL (con filtro por equipo) ====================
@players_bp.route('/', methods=['GET'])
def get_players():
    """
    Obtiene todos los jugadores.
    Query param opcional: ?team_id=1  (filtra por equipo)
    """
    team_id = request.args.get('team_id')
    all_players = Player.load_all()
    
    if team_id:
        try:
            team_id = int(team_id)
            filtered = [p for p in all_players if p.team_id == team_id]
            return jsonify([p.to_dict() for p in filtered]), 200
        except ValueError:
            return jsonify({'error': 'team_id debe ser un número'}), 400
    
    return jsonify([p.to_dict() for p in all_players]), 200

# ==================== READ ONE ====================
@players_bp.route('/<int:player_id>', methods=['GET'])
def get_player(player_id):
    """Obtiene un jugador por su ID."""
    player = Player.get_by_id(player_id)
    if player:
        return jsonify(player.to_dict()), 200
    return jsonify({'error': 'Jugador no encontrado'}), 404

# ==================== CREATE ====================
@players_bp.route('/', methods=['POST'])
@admin_required
def create_player():
    """
    Crea un nuevo jugador.
    Body JSON con todos los campos requeridos.
    Ejemplo: { "name": "Lionel", "surname": "Messi", ... }
    """
    data = request.get_json()
    if not data:
        return jsonify({'error': 'Se requiere JSON'}), 400
    
    # Validar campos obligatorios
    required = ['name', 'surname', 'age', 'position', 'team ID']
    missing = [f for f in required if f not in data]
    if missing:
        return jsonify({'error': f'Faltan campos: {missing}'}), 400
    
    # Generar nuevo ID (si no viene en el JSON)
    if 'ID' not in data or not data['ID']:
        all_players = Player.load_all()
        new_id = max([p.id for p in all_players], default=0) + 1
    else:
        new_id = data['ID']
        # Verificar que no exista ya un jugador con ese ID
        if Player.get_by_id(new_id):
            return jsonify({'error': f'Ya existe un jugador con ID {new_id}'}), 409
    
    # Crear objeto Player
    try:
        player = Player(
            id=new_id,
            name=data['name'],
            surname=data['surname'],
            age=data['age'],
            height=data.get('height'),
            weight=data.get('weight'),
            position=data['position'],
            jersey_number=data.get('jersey number'),
            team_outside_world_cup=data.get('team outside the World Cup'),
            debut_date=data.get('date of debut with the national team'),
            goals=data.get('goals', 0),
            assists=data.get('assists', 0),
            games_played=data.get('games played', 0),
            photo=data.get('photo'),
            team_id=data['team ID']
        )
        player.save()  # Guarda en el JSON
        return jsonify(player.to_dict()), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# ==================== UPDATE ====================
@players_bp.route('/<int:player_id>', methods=['PUT'])

@admin_required
def update_player(player_id):
    """Actualiza un jugador existente."""
    existing = Player.get_by_id(player_id)
    if not existing:
        return jsonify({'error': 'Jugador no encontrado'}), 404
    
    data = request.get_json()
    if not data:
        return jsonify({'error': 'Se requiere JSON'}), 400
    
    # Actualizar solo los campos enviados
    for field in ['name', 'surname', 'age', 'height', 'weight', 'position',
                  'jersey_number', 'team_outside_world_cup', 'debut_date',
                  'goals', 'assists', 'games_played', 'photo', 'team_id']:
        if field in data:
            setattr(existing, field, data[field])
    
    # Si se envía 'ID' o 'team ID' con otro nombre, manejarlos
    if 'ID' in data:
        existing.id = data['ID']  # Podría cambiar el ID, cuidado.
    if 'team ID' in data:
        existing.team_id = data['team ID']
    
    existing.save()  # Guarda cambios
    return jsonify(existing.to_dict()), 200

# ==================== DELETE ====================
@players_bp.route('/<int:player_id>', methods=['DELETE'])

@admin_required
def delete_player(player_id):
    """Elimina un jugador."""
    player = Player.get_by_id(player_id)
    if not player:
        return jsonify({'error': 'Jugador no encontrado'}), 404
    
    player.delete()
    return jsonify({'message': 'Jugador eliminado correctamente'}), 200