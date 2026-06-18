from data_base.database import connection, cursor
from datetime import datetime

class Player:
    def __init__(self, id=None, name=None, surname=None, age=None, height=None,
                 weight=None, position=None, jersey_number=None,
                 team_outside_world_cup=None, debut_date=None,
                 goals=0, assists=0, games_played=0,
                 photo=None, team_id=None, is_active=True):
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
        self.is_active = is_active

    def to_dict(self):
        debut = self.debut_date
        if isinstance(debut, datetime):
            debut = debut.strftime('%Y-%m-%d')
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
            "date of debut with the national team": debut,
            "goals": self.goals,
            "assists": self.assists,
            "games played": self.games_played,
            "photo": self.photo,
            "team ID": self.team_id,
            "is_active": self.is_active
        }

    @classmethod
    def load_all(cls, include_inactive=False):
        if include_inactive:
            cursor.execute("SELECT * FROM players")
        else:
            cursor.execute("SELECT * FROM players WHERE is_active = 1")
        rows = cursor.fetchall()
        return [cls(**row) for row in rows]

    @classmethod
    def get_by_id(cls, player_id, include_inactive=False):
        if include_inactive:
            cursor.execute("SELECT * FROM players WHERE id = %s", (player_id,))
        else:
            cursor.execute("SELECT * FROM players WHERE id = %s AND is_active = 1", (player_id,))
        row = cursor.fetchone()
        return cls(**row) if row else None

    @classmethod
    def get_by_team(cls, team_id, include_inactive=False):
        if include_inactive:
            cursor.execute("SELECT * FROM players WHERE team_id = %s", (team_id,))
        else:
            cursor.execute("SELECT * FROM players WHERE team_id = %s AND is_active = 1", (team_id,))
        rows = cursor.fetchall()
        return [cls(**row) for row in rows]

    def save(self):
        if self.id:
            # Actualizar
            cursor.execute("""
                UPDATE players SET
                    name = %s, surname = %s, age = %s, height = %s, weight = %s,
                    position = %s, jersey_number = %s,
                    team_outside_world_cup = %s, debut_date = %s,
                    goals = %s, assists = %s, games_played = %s,
                    photo = %s, team_id = %s, is_active = %s
                WHERE id = %s
            """, (self.name, self.surname, self.age, self.height, self.weight,
                  self.position, self.jersey_number,
                  self.team_outside_world_cup, self.debut_date,
                  self.goals, self.assists, self.games_played,
                  self.photo, self.team_id, self.is_active, self.id))
        else:
            # Insertar
            cursor.execute("""
                INSERT INTO players
                (name, surname, age, height, weight, position, jersey_number,
                 team_outside_world_cup, debut_date, goals, assists, games_played,
                 photo, team_id, is_active)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            """, (self.name, self.surname, self.age, self.height, self.weight,
                  self.position, self.jersey_number,
                  self.team_outside_world_cup, self.debut_date,
                  self.goals, self.assists, self.games_played,
                  self.photo, self.team_id, self.is_active))
            self.id = cursor.lastrowid
        connection.commit()

    def delete(self):
        """Soft delete: marca como inactivo"""
        self.is_active = False
        self.save()

    def restore(self):
        """Restaura un jugador eliminado lógicamente"""
        self.is_active = True
        self.save()
        