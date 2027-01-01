#!/bin/sh
# Refabrique patron/index.html après chaque changement de index.html
sed -e 's|<html lang="fr">|<html lang="fr" data-app="patron">|' -e 's|<title>Mon Comptoir</title>|<title>Mon Comptoir Patron</title>|' \
 -e 's|web-app-title" content="Mon Comptoir"|web-app-title" content="Patron"|' -e 's|theme-color" content="#3a3a9f"|theme-color" content="#a33419"|' \
 -e 's|^header{background:var(--main)|header{background:#a33419|' -e 's|#shop small{color:#dcdbff|#shop small{color:#ffe3da|' index.html > patron/index.html
