"""1. Leer el CSV
Usar el módulo csv Guardar los datos en una lista de diccionarios

2. Mostrar productos
Imprimir todos los productos de forma ordenada

3. Editar un producto
Pedir al usuario el id
Permitir modificar:
precio o stock

4. Guardar cambios en el CSV
Sobrescribir el archivo con los datos actualizados

5. Exportar a JSON
Crear un archivo productos.json
Usar el módulo json"""

import csv, os, json

def menu():
    os.system('cls' if os.name == 'nt' else 'clear')
    print("1. Mostrar productos")
    print("2. Editar un producto")
    print("3. Guardar cambios en el CSV")
    print("4. Exportar a JSON")
    print("5. Salir")

def cargar_datos(productos):
    datos = []
    os.system('cls' if os.name == 'nt' else 'clear')
    if os.path.exists(productos):
        with open(productos, 'r') as archivo:
            Lector = csv.reader(archivo)
            for fila in Lector:
                datos.append(fila)
                
    else:
        print("El archivo no existe.")
    return datos

def mostrar_productos(datos):
    os.system('cls' if os.name == 'nt' else 'clear')
    if not datos:
        print("No hay productos cargados.")
        input("Presione Enter para continuar...")
        return
    for producto in datos:
        print(f"ID: {producto[0]}, Nombre: {producto[1]}, Precio: {producto[2]}, Stock: {producto[3]}")
    input("Presione Enter para continuar...")


def editar_producto(datos):
    os.system('cls' if os.name == 'nt' else 'clear')
    print(f"Productos disponibles:")
    mostrar_productos(datos)
    id_producto = input("Ingrese el ID del producto a editar: ")
    for producto in datos:
        if producto[0] == id_producto:
            print("Producto encontrado:")
            campo = input("¿Qué desea modificar? (1 = precio/2 =stock): ")
            if campo == "precio" or campo == "1":
                nuevo_precio = input("Ingrese el nuevo precio: ")
                producto[2] = nuevo_precio
                print("Precio modificado exitosamente.")
            elif campo == "stock" or campo == "2":
                nuevo_stock = input("Ingrese el nuevo stock: ")
                producto[3] = nuevo_stock
                print("Stock modificado exitosamente.")
            else:
                print("Opción no válida.")
            return   
    print("Producto no encontrado.")

def guardar_datos(productos, datos):
    with open(productos, 'w') as archivo:
        Escritor = csv.writer(archivo)
        Escritor.writerows(datos)

def exportar_a_json(productos, datos):
    lista_productos = []
    os.system('cls' if os.name == 'nt' else 'clear')
    for productos in datos:
        diccionario_producto = {
            "id": productos[0],
            "nombre": productos[1],
            "precio": productos[2],
            "stock": productos[3]
        }
        lista_productos.append(diccionario_producto)
        with open('productos.json', 'w') as archivo_json:
            json.dump(lista_productos, archivo_json, indent=4)

def salir():
    os.system('cls' if os.name == 'nt' else 'clear')
    print("Saliendo del programa...")
    exit()
