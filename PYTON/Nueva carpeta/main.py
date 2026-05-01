from gestion_datos import *

if __name__ == "__main__":
    while True:
        datos = cargar_datos("productos.csv")
        menu()
        opcion = input("Seleccione una opcion: ")
        if opcion == "1":
            mostrar_productos(datos)
        elif opcion == "2":
            editar_producto(datos)
        elif opcion == "3":
            guardar_datos("productos.csv", datos)
        elif opcion == "4":
            exportar_a_json("productos.csv", datos)
        elif opcion == "5":
            salir()
        else:
            print("Opcion no valida")
