from django.contrib import admin
from .models import Aplications


class MyModelAdmin(admin.ModelAdmin):
    readonly_fields = ('date',)

admin.site.register(Aplications, MyModelAdmin)
