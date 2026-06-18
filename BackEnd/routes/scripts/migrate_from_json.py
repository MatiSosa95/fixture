import json
import os
import sys
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from data_base.database import connection, cursor
from models.player import Player

def migrate():
    json_path = os.path.join(os.path.dirname(__file__), '..', 'data', 'players.json')
    with open(json_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    count = 0
    batch_size = 100
    for p in data['players']:
        player = Player(
            name=p['name'],
            surname=p['surname'],
            age=p['age'],
            height=p['height'],
            weight=p['weight'],
            position=p['position'],
            jersey_number=p['jersey number'],
            team_outside_world_cup=p['team outside the World Cup'],
            debut_date=p['date of debut with the national team'],
            goals=p['goals'],
            assists=p['assists'],
            games_played=p['games played'],
            photo=p['photo'],
            team_id=p['team ID'],
            is_active=p.get('is_active', True)
        )
        player.save()
        count += 1
        if count % batch_size == 0:
            print(f'Migrados {count} jugadores...')
            connection.commit()
    
    connection.commit()
    print(f'✅ Migración completada. {count} jugadores insertados.')

if __name__ == '__main__':
    migrate()