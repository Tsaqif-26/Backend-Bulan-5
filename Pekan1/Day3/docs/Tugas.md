Items:
SELECT * FROM items;

 id |       name       | category |    price    | is_active
----+------------------+----------+-------------+-----------
  2 | Laptop Gaming    | Laptop   |  9000000.00 | t
  3 | Laptop Kerja     | Laptop   | 20000000.00 | t
  4 | Laptop Edit      | Laptop   |  5000000.00 | t
  5 | Laptop Belajar   | Laptop   |  7000000.00 | t
  6 | Laptop Streaming | Laptop   | 25000000.00 | t


Items Diatas 5 Juta:
SELECT * FROM items WHERE price > 5000000;

 id |       name       | category |    price    | is_active
----+------------------+----------+-------------+-----------
  2 | Laptop Gaming    | Laptop   |  9000000.00 | t
  3 | Laptop Kerja     | Laptop   | 20000000.00 | t
  5 | Laptop Belajar   | Laptop   |  7000000.00 | t
  6 | Laptop Streaming | Laptop   | 25000000.00 | t


Items category 'Laptop':
SELECT * FROM items WHERE category = 'Laptop';

 id |       name       | category |    price    | is_active
----+------------------+----------+-------------+-----------
  2 | Laptop Gaming    | Laptop   |  9000000.00 | t
  3 | Laptop Kerja     | Laptop   | 20000000.00 | t
  4 | Laptop Edit      | Laptop   |  5000000.00 | t
  5 | Laptop Belajar   | Laptop   |  7000000.00 | t
  6 | Laptop Streaming | Laptop   | 25000000.00 | t


Update Harga:
update items set price = 7500000 where id = 5;

 id |       name       | category |    price    | is_active
----+------------------+----------+-------------+-----------
  2 | Laptop Gaming    | Laptop   |  9000000.00 | t
  3 | Laptop Kerja     | Laptop   | 20000000.00 | t
  4 | Laptop Edit      | Laptop   |  5000000.00 | t
  6 | Laptop Streaming | Laptop   | 25000000.00 | t
  5 | Laptop Belajar   | Laptop   |  7500000.00 | t


Delete items paling murah:
Delete from items where id=4;

 id |       name       | category |    price    | is_active
----+------------------+----------+-------------+-----------
  5 | Laptop Belajar   | Laptop   |  7500000.00 | t
  2 | Laptop Gaming    | Laptop   |  9000000.00 | t
  3 | Laptop Kerja     | Laptop   | 20000000.00 | t
  6 | Laptop Streaming | Laptop   | 25000000.00 | t


Pilihan Ganda:

1. b
2. c
3. c
4. c
5. b
6. a
7. b
8. c
9. c
10. b