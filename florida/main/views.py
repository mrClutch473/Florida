import datetime

from django.shortcuts import render, redirect
from django.http import HttpResponse
from .forms import AplicationsForm

#Основные функции для обработки страниц:

def main_page(request):
    err = ''
    if request.method == 'POST':
        form = AplicationsForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('success')
        else:
            err = 'Форма заполнена некорректно, проверьте данные и повторите запрос'


    form = AplicationsForm

    data = {
        'form': form,
        'error': err
    }

    return render(request, 'main/main_page_template.html', data)


def sucses_asert(request):
    return render(request, 'main/sucsesful_asert.html')

def miami_page(request):
    return render(request, 'main/maiami_page.html')

def orlando_page(request):
    return render(request, 'main/orlando_page.html')

def keywest_page(request):
    return render(request, 'main/key-west_page.html')

def page404(request):
    return render(request, 'main/page404.html')

def fort(request):
    return render(request, 'main/fort_page.html')

def tampa(request):
    return render(request, 'main/tampa_page.html')