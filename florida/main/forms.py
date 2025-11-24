from .models import Aplications
from django.forms import ModelForm, TextInput, Select, Textarea, ChoiceField


class AplicationsForm(ModelForm):
    class Meta:
        model = Aplications
        fields = ['name', 'mail', 'city', 'massage']

        widgets = {
            'name': TextInput(attrs={
                'id': 'name',
                'placeholder': 'Ваше имя'
            }),
            'mail': TextInput(attrs={
                'id': 'email',
                'placeholder': 'Ваша почта'
            }),
            'massage': Textarea(attrs={
                'id': 'message',
                'rows': '6',
                'placeholder': 'Распишите ваши предпочтения по туру, укажите что бы вы хотели увидеть, а также обязательно укажите удобные для вас даты и количество персон'
            })
        }