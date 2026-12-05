from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {
        "message": "Welcome to the ModMyRide API!",
        "status": "Backend is running"
    }
vehicles = [
    {
        "year": 1996,
        "make": "BMW",
        "model": "328i",
        "trim": "Base",
        "engine": "2.8L Inline-6"
    },
    {
        "year": 1999,
        "make": "BMW",
        "model": "M3",
        "trim": "E36",
        "engine": "3.2L Inline-6"
    },
    {
        "year": 2005,
        "make": "Honda",
        "model": "Civic",
        "trim": "EX",
        "engine": "1.7L Inline-4"
    }
]
@app.get("/vehicles/search")
def search_vehicles(q: str):
    results = []

    for vehicle in vehicles:
        vehicle_info = (
            f"{vehicle['year']} "
            f"{vehicle['make']} "
            f"{vehicle['model']} "
            f"{vehicle['trim']} "
            f"{vehicle['engine']}"
        )

        if q.lower() in vehicle_info.lower():
            results.append(vehicle)

    return results

@app.get("/vehicles/makes")
def get_vehicle_makes():
    makes = []

    for vehicle in vehicles:
        make = vehicle["make"]

        if make not in makes:
            makes.append(make)

    return makes

@app.get("/vehicles/models")
def get_vehicle_models(make: str):
    models = []

    for vehicle in vehicles:
        if vehicle["make"].lower() == make.lower():
            model = vehicle["model"]

            if model not in models:
                models.append(model)

    return models

@app.get("/vehicles/years")
def get_vehicle_years():
    years = []

    for vehicle in vehicles:
        year = vehicle["year"]

        if year not in years:
            years.append(year)

    return sorted(years, reverse=True)

@app.get("/vehicles/makes/by-year")
def get_makes_by_year(year: int):
    makes = []

    for vehicle in vehicles:
        if vehicle["year"] == year:
            make = vehicle["make"]

            if make not in makes:
                makes.append(make)

    return makes
@app.get("/vehicles/models/by-year-and-make")
def get_models_by_year_and_make(year: int, make: str):
    models = []

    for vehicle in vehicles:
        if vehicle["year"] == year and vehicle["make"].lower() == make.lower():
            model = vehicle["model"]

            if model not in models:
                models.append(model)

    return models