from django.urls import path
from . import views

urlpatterns = [
    path('', views.main_page, name='home'),
    path('/page404', views.page404, name='404'),
    path('/successful_asert', views.sucses_asert, name='success'),
    path('/miami', views.miami_page, name='miami'),
    path('/orlando', views.orlando_page, name='orlando'),
    path('/key-west', views.keywest_page, name='key-west'),
    path('/fort-lauderdale', views.fort, name='fort'),
    path('/tampa', views.tampa, name='tampa')
]
