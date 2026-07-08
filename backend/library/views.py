from django.http import JsonResponse
from .db import books_collection
from django.views.decorators.csrf import csrf_exempt
import json


def get_books(request):

    books = []

    for book in books_collection.find():

        book["_id"] = str(book["_id"])

        books.append(book)

    return JsonResponse(books, safe=False)


@csrf_exempt
def add_book(request):

    if request.method == "POST":

        data = json.loads(request.body)

        books_collection.insert_one(data)

        return JsonResponse({
            "message": "Book Added Successfully"
        })


@csrf_exempt
def update_book(request, book_id):

    if request.method == "PUT":

        data = json.loads(request.body)

        books_collection.update_one(
            {"book_id": int(book_id)},
            {"$set": data}
        )

        return JsonResponse({
            "message": "Book Updated Successfully"
        })


@csrf_exempt
def delete_book(request, book_id):

    if request.method == "DELETE":

        books_collection.delete_one(
            {"book_id": int(book_id)}
        )

        return JsonResponse({
            "message": "Book Deleted Successfully"
        })