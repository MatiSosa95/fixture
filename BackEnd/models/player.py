import json
import os

class Player:
    def __init__(self, id, name, surname, age, height, weight, position, 
                 jersey_number, team_outside_world_cup, debut_date, 
                 goals, assists, games_played, photo, team_id, is_active=True):
        self.id = id
        self.name = name
        self.surname = surname
        self.age = age
        self.height = height
        self.weight = weight
        self.position = position
        self.jersey_number = jersey_number
        self.team_outside_world_cup = team_outside_world_cup
        self.debut_date = debut_date
        self.goals = goals
        self.assists = assists
        self.games_played = games_played
        self.photo = photo
        self.team_id = team_id
        self.is_active = is_active  # NUEVO: campo para soft delete

    def to_dict(self):
        return {
            "ID": self.id,
            "name": self.name,
            "surname": self.surname,
            "age": self.age,
            "height": self.height,
            "weight": self.weight,
            "position": self.position,
            "jersey number": self.jersey_number,
            "team outside the World Cup": self.team_outside_world_cup,
            "date of debut with the national team": self.debut_date,
            "goals": self.goals,
            "assists": self.assists,
            "games played": self.games_played,
            "photo": self.photo,
            "team ID": self.team_id,
            "is_active": self.is_active   # NUEVO: incluido en el JSON
        }

    @classmethod
    def load_all(cls, include_inactive=False):
        """
        Carga jugadores desde el JSON.
        Si include_inactive es False (por defecto), solo devuelve los activos.
        """
        json_path = os.path.join(os.path.dirname(__file__), '..', 'data', 'players.json')
        with open(json_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        
        players = []
        for p in data['players']:
            # Si el campo 'is_active' no existe, lo consideramos activo (para compatibilidad)
            is_active = p.get('is_active', True)
            if not include_inactive and not is_active:
                continue
            player = cls(
                id=p['ID'],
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
                is_active=is_active
            )
            players.append(player)
        return players

    @classmethod
    def get_by_team(cls, team_id, include_inactive=False):
        all_players = cls.load_all(include_inactive)
        return [p for p in all_players if p.team_id == team_id]

    @classmethod
    def get_by_id(cls, player_id, include_inactive=False):
        all_players = cls.load_all(include_inactive)
        for p in all_players:
            if p.id == player_id:
                return p
        return None

    @classmethod
    def save_all(cls, players_list):
        json_path = os.path.join(os.path.dirname(__file__), '..', 'data', 'players.json')
        players_dict = [p.to_dict() for p in players_list]
        with open(json_path, 'w', encoding='utf-8') as f:
            json.dump({"players": players_dict}, f, indent=2, ensure_ascii=False)

    def save(self):
        all_players = Player.load_all(include_inactive=True)  # cargar todos, incluso inactivos
        for i, p in enumerate(all_players):
            if p.id == self.id:
                all_players[i] = self
                break
        else:
            all_players.append(self)
        Player.save_all(all_players)

    def delete(self):
        """Eliminación lógica: marca como inactivo en lugar de borrar."""
        self.is_active = False
        self.save()   # guarda el cambio

    def restore(self):
        """Restaura un jugador eliminado lógicamente."""
        self.is_active = True
        self.save()