from django.shortcuts import render
from rest_framework import viewsets, permissions
from .serializers import *
from .models import *
from rest_framework.response import Response

class CountryViewset(viewsets.ViewSet):
    permissions_classes = [permissions.AllowAny]
    queryset = Country.objects.all()
    serializer_class = CountrySerializer

    def list(self, request):
        queryset = Country.objects.all()
        serializer = self.serializer_class(queryset, many=True)
        return Response(serializer.data)


class LeagueViewset(viewsets.ViewSet):
    permissions_classes = [permissions.AllowAny]
    queryset = League.objects.all()
    serializer_class = LeagueSerializer

    def list(self, request):
        queryset = League.objects.all()
        serializer = self.serializer_class(queryset, many=True)
        return Response(serializer.data)
    

class CharacteristicsViewset(viewsets.ViewSet):
    permissions_classes = [permissions.AllowAny]
    queryset = Characteristics.objects.all()
    serializer_class = CharacteristicsSerializer

    def list(self, request):
        queryset = Characteristics.objects.all()
        serializer = self.serializer_class(queryset, many=True)
        return Response(serializer.data)