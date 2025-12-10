1. create table:
create table categories (id serial primary key, name varchar(50) unique not null);

 id |   name
----+----------
  1 | laptop
  2 | mouse
  3 | keyboard

2. alter table:
alter table items add column category_id INT REFERENCES categories(id) ON DELETE CASCADE;
ALTER TABLE

3. category_id:
select * from items;

 id |       name       | category |    price    | is_active | category_id
----+------------------+----------+-------------+-----------+-------------
  2 | Laptop Gaming    | Laptop   |  9000000.00 | t         |           1
  3 | Laptop Kerja     | Laptop   | 20000000.00 | t         |           1
  6 | Laptop Streaming | Laptop   | 25000000.00 | t         |           1
  5 | Laptop Belajar   | Laptop   |  7500000.00 | t         |           1


4. query join:

toko_laptop_db=# select items.id, items.name, items.price, categories.name as category_name
toko_laptop_db-# from items
toko_laptop_db-# join categories on items.category_id = categories.id;

 id |       name       |    price    | category_name
----+------------------+-------------+---------------
  2 | Laptop Gaming    |  9000000.00 | laptop
  3 | Laptop Kerja     | 20000000.00 | laptop
  6 | Laptop Streaming | 25000000.00 | laptop
  5 | Laptop Belajar   |  7500000.00 | laptop

5. query aggregation: 

toko_laptop_db=# select categories.name as category_name, count(items.id) as jumlah_barang
toko_laptop_db-# from items
toko_laptop_db-# join categories on items.category_id = categories.id
toko_laptop_db-# group by categories.name;

 category_name | jumlah_barang
---------------+---------------
 laptop        |             4

kategori termahal:
toko_laptop_db=# select categories.name as category_name, max(items.price) as harga_termahal
toko_laptop_db-# from items
toko_laptop_db-# join categories on items.category_id = categories.id
toko_laptop_db-# group by categories.name;

 category_name | harga_termahal
---------------+----------------
 laptop        |    25000000.00



Pilihan Ganda:

1. b
2. b
3. c
4. c
5. b
6. a
7. c
8. b
9. c
10. c