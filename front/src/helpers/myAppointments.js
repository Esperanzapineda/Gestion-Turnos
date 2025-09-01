const appointmentsData = [
    {
        "id": 1,
        "date": "2021-01-01",
        "time": "10:00",
        "status": "active",
        user:{
            id:1,
            name: "Esperanza Pineda",
            email: "Esperanza@gmail.com",
            birthdate: "1995-11-19",
            nDni: 12345
        },
    },

    {
        "id": 2,
        "date": "2025-01-01",
        "time": "11:00",
        "status": "cancelled",
        user:{
            id:1,
            name: "Salome Rojas",
            email: "Salome@gmail.com",
            birthdate: "2023-02-26",
            nDni: 54321
        },
    },

    {
        "id": 3,
        "date": "2024-02-01",
        "time": "08:00",
        "status": "active",
        user:{
            id:1,
            name: "Samuel Rojas",
            email: "Samuel@gmail.com",
            birthdate: "2015-06-07",
            nDni: 54321
        },
    },
]
export default appointmentsData;