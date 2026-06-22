from mongoengine import Document, StringField, ListField


class Disease(Document):
    name = StringField(required=True, unique=True, max_length=100)
    description = StringField(required=True)
    symptoms = ListField(StringField())
    transmission_method = StringField(required=True)
    risk_level = StringField(required=True, choices=['low', 'medium', 'high', 'critical'])
