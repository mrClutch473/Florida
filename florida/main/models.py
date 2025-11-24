from django.db import models


class Aplications(models.Model):
    name = models.CharField('Имя', max_length=50)
    mail = models.EmailField('Почта', max_length=50)
    CITIES = [
        ('choose_tour', '- Выберите тур -'),
        ('orlando', 'Орландо'),
        ('miami', 'Майами'),
        ('ki-yest', 'Ки-Уэст'),
        ('fort-lauderdale', 'Форт-Лодердейл'),
        ('tampa', 'Тампа'),
        ('everglade', 'Эверглейдс'),
    ]
    city = models.CharField(max_length=20, choices=CITIES, default='choose_tour')
    massage = models.TextField('Сообщение')
    date = models.DateTimeField('Дата Обращения', auto_now=True)

    def __str__(self):
        return self.name

    class Meta:
        verbose_name = "Заявку"
        verbose_name_plural = "Заявки"