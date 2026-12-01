create database Oficinas;
USE oficinas;

create table oficina(
    id int auto_increment primary key, 
    nome varchar(80),
    turno int(20),
);

insert into oficina (`Robótica`, 60);
insert into oficina (`Python`, 50);

show table;
