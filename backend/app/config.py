from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str = "mysql+pymysql://root:Shridhar%401234@localhost:3306/antique_jewelry"
    secret_key: str = "antique-jewelry-secret-key"

    class Config:
        env_file = ".env"


settings = Settings()
