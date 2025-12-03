Route 1
localhost:5000/api/food

Output:
{
    "status": true,
    "jumlah": 3,
    "data": [
        {
            "id": 1,
            "nama": "Nasi Pecel",
            "harga": 15000
        },
        {
            "id": 2,
            "nama": "Nasi Goreng",
            "harga": 10000
        },
        {
            "id": 3,
            "nama": "Nasi Padang",
            "harga": 20000
        }
    ]
}

Route 2
localhost:5000/api/food/1

Output:
{
    "status": true,
    "data": {
        "id": 1,
        "nama": "Nasi Pecel",
        "harga": 15000
    }
}

Route 3
localhost:5000/api/search?name=padang

Output:
{
    "success": true,
    "filtered_result": [
        {
            "id": 3,
            "nama": "Nasi Padang",
            "harga": 20000
        }
    ]
}

Route 4
curl -X POST http://localhost:5000/api/food \
  -H "Content-Type: application/json" \
  -d '{
    "nama": "Mie Ayam",
    "harga": 12000
  }'

Output:
{
    "success": true,
    "message": "Menu Baru Ditambahkan",
    "data": [
        {
            "id": 1,
            "nama": "Nasi Pecel",
            "harga": 15000
        },
        {
            "id": 2,
            "nama": "Nasi Goreng",
            "harga": 10000
        },
        {
            "id": 3,
            "nama": "Nasi Padang",
            "harga": 20000
        },
        {
            "id": 4,
            "nama": "Mie Ayam",
            "harga": 12000
        }
    ]
}

Route 5
curl -X PUT http://localhost:5000/api/food/3 \
  -H "Content-Type: application/json" \
  -d '{
    "harga": 18000
  }'

Output:
{
    "success": true,
    "message": "Menu berhasil diperbarui",
    "data": {
        "id": 3,
        "nama": "Nasi Padang",
        "harga": 18000
    }
}

Route 6
curl -X DELETE http://localhost:5000/api/food/4

Output:
{
    "success": true,
    "message": "Menu sudah Terhapus",
    "data": {
        "id": 4,
        "nama": "Mie Ayam",
        "harga": 12000
    }
}
