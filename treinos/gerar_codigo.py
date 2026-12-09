"""Gera um código de presente para a Loja e a linha para colar em PRESENTES (app/loja.js).

Uso: python3 treinos/gerar_codigo.py 300            (300 pontos)
     python3 treinos/gerar_codigo.py 200 --ofensiva (200 pontos e a última ofensiva de volta)

O código tem 12 caracteres sem letras ambíguas (sem 0/O, 1/I/L): mais de 10^17 combinações, o que
torna inviável descobri-lo testando a partir do hash publicado no código.
"""

import argparse
import hashlib
import secrets

ALFABETO = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"


def main():
    p = argparse.ArgumentParser(description="Gera um código de presente.")
    p.add_argument("pontos", type=int)
    p.add_argument("--ofensiva", action="store_true", help="devolve também a última ofensiva que apagou")
    args = p.parse_args()
    if not 0 <= args.pontos <= 1000:
        raise SystemExit("Pontos de 0 a 1000.")
    corpo = "".join(secrets.choice(ALFABETO) for _ in range(12))
    codigo = f"PRESENTE-{corpo[:4]}-{corpo[4:8]}-{corpo[8:]}"
    normalizado = "".join(c for c in codigo.upper() if c.isalnum())
    hash_ = hashlib.sha256(normalizado.encode()).hexdigest()
    ofensiva = ", ofensiva: true" if args.ofensiva else ""
    print(f"Código para a pessoa: {codigo}")
    print("Linha para colar em PRESENTES, em treinos/app/loja.js:")
    print(f"  '{hash_}': {{ pontos: {args.pontos}{ofensiva} }},")


if __name__ == "__main__":
    main()
