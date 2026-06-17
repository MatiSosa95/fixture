
from flask import Blueprint, request, jsonify
from ..models import Match, Stadiums
from ..models.db import db
from .auth_route import token_required, admin_required
from sqlalchemy import or_

matches_bp = Blueprint('matches', __name__)

# ==================== READ con filtros ====================
@matches_bp.route('/', methods=['GET'])
def get_matches():
    stage = request.args.get('stage')
    match_date = request.args.get('match_date')  # formato YYYY-MM-DD
    home = request.args.get('home')
    away = request.args.get('away')
    team = request.args.get('team')
    team1 = request.args.get('team1')
    team2 = request.args.get('team2')

    query = Match.query

    if stage:
        query = query.filter(Match.stage == stage)
    if match_date:
        query = query.filter(Match.match_date == match_date)
    if home:
        query = query.filter(Match.home_team == home)
    if away:
        query = query.filter(Match.away_team == away)
    if team:
        query = query.filter(or_(Match.home_team == team, Match.away_team == team))
    if team1 and team2:
        query = query.filter(
            or_(
                (Match.home_team == team1) & (Match.away_team == team2),
                (Match.home_team == team2) & (Match.away_team == team1)
            )
        )

    matches = query.order_by(Match.id).all()
    # Incluir el nombre del estadio en la respuesta
    result = []
    for m in matches:
        data = m.to_dict()
        stadium = Stadiums.query.get(m.stadium_id)
        data['venue'] = stadium.name if stadium else None
        result.append(data)
    return jsonify(result), 200

# ==================== READ uno ====================
@matches_bp.route('/<int:match_id>', methods=['GET'])
def get_match(match_id):
    match = Match.query.get_or_404(match_id)
    data = match.to_dict()
    stadium = Stadiums.query.get(match.stadium_id)
    data['venue'] = stadium.name if stadium else None
    return jsonify(data), 200

# ==================== CREATE ====================
@matches_bp.route('/', methods=['POST'])
@token_required
@admin_required
def create_match():
    data = request.get_json()
    required_fields = ['stage', 'home_team', 'away_team', 'match_date', 'stadium_id']
    missing = [f for f in required_fields if f not in data]
    if missing:
        return jsonify({'message': f'Faltan campos: {missing}'}), 400

    match = Match(
        stage=data['stage'],
        home_team=data['home_team'],
        away_team=data['away_team'],
        match_date=datetime.strptime(data['match_date'], '%Y-%m-%d').date(),
        stadium_id=data['stadium_id'],
        home_score=data.get('home_score'),
        away_score=data.get('away_score'),
        checked=data.get('checked', False)
    )
    db.session.add(match)
    db.session.commit()
    return jsonify(match.to_dict()), 201

# ==================== UPDATE ====================
@matches_bp.route('/<int:match_id>', methods=['PUT'])
@token_required
@admin_required
def update_match(match_id):
    match = Match.query.get_or_404(match_id)
    data = request.get_json()
    updatable_fields = ['stage', 'home_team', 'away_team', 'match_date', 'stadium_id',
                        'home_score', 'away_score', 'checked']
    for field in updatable_fields:
        if field in data:
            if field == 'match_date':
                setattr(match, field, datetime.strptime(data[field], '%Y-%m-%d').date())
            else:
                setattr(match, field, data[field])
    db.session.commit()
    return jsonify(match.to_dict()), 200

# ==================== DELETE ====================
@matches_bp.route('/<int:match_id>', methods=['DELETE'])
@token_required
@admin_required
def delete_match(match_id):
    match = Match.query.get_or_404(match_id)
    db.session.delete(match)
    db.session.commit()
    return jsonify({'message': 'Partido eliminado correctamente'}), 200