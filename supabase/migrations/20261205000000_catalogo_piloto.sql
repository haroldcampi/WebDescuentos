-- Habilita los productos piloto para votos y comentarios sin borrar registros anteriores.
insert into public.productos_validos (id) values
  ('walmart-11381274874'),
  ('bestbuy-jj8586438h')
on conflict (id) do nothing;
