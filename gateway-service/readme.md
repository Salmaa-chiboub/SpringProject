## README.md - Gateway Service

```markdown
# API Gateway Service

## Overview

L'API Gateway est le point d'entrée unique de l'architecture microservices. Il route toutes les requêtes vers les services appropriés.

## Architecture

```
[Frontend] → API Gateway (8080) → Student Service (8081)
                               → Course Service (8082)
                               → Enrollment Service (8083)
```

## Ports des services

| Service | Port |
|---------|------|
| API Gateway | 8080 |
| Student Service | 8081 |
| Course Service | 8082 |
| Enrollment Service | 8083 |

---

## Base URL

```
http://localhost:8080
```

---

## 1. Student Service Endpoints

### 1.1 Récupérer un étudiant par son CNIE

**Endpoint:** `GET /api/students/by-cnie/{cnie}`

**Paramètres:**
| Nom | Type | Description |
|-----|------|-------------|
| cnie | Path Variable | CNIE de l'étudiant |

**Exemple:**
```bash
GET http://localhost:8080/api/students/by-cnie/Z683653
```

**Réponse (200 OK):**
```json
{
    "id": 4,
    "cnie": "Z683653",
    "firstName": "Salma",
    "lastName": "Chiboub",
    "email": "salmachibou08@gmail.com",
    "verified": true,
    "idCardPath": "uploads/id-cards/...",
    "verificationDate": "2026-05-24T10:30:00"
}
```

**Erreurs:**
| Code | Cause |
|------|-------|
| 404 | Étudiant non trouvé |
| 500 | Erreur serveur |

---

### 1.2 Créer un étudiant

**Endpoint:** `POST /api/students`

**Content-Type:** `application/json`

**Body:**
```json
{
    "cnie": "Z683653",
    "firstName": "Salma",
    "lastName": "Chiboub",
    "email": "salma@email.com"
}
```

**Réponse (201 Created):**
```json
{
    "id": 5,
    "cnie": "Z683653",
    "firstName": "Salma",
    "lastName": "Chiboub",
    "email": "salma@email.com",
    "verified": false
}
```

---

### 1.3 Enregistrer un étudiant avec vérification OCR

**Endpoint:** `POST /api/students/register-with-verification`

**Content-Type:** `multipart/form-data`

**Form Data:**
| Champ | Type | Description |
|-------|------|-------------|
| cnie | String | CNIE de l'étudiant |
| firstName | String | Prénom |
| lastName | String | Nom |
| email | String | Email |
| idCard | File | Image de la carte d'identité |

**Exemple (curl):**
```bash
curl -X POST http://localhost:8080/api/students/register-with-verification \
  -F "cnie=Z683653" \
  -F "firstName=Salma" \
  -F "lastName=Chiboub" \
  -F "email=salma@email.com" \
  -F "idCard=@/chemin/vers/carte.jpg"
```

**Réponse (200 OK):**
```json
{
    "message": "Étudiant enregistré avec succès",
    "studentId": 4,
    "cnie": "Z683653"
}
```

**Erreurs:**
| Code | Cause |
|------|-------|
| 400 | CNIE ne correspond pas ou âge < 18 |
| 409 | Étudiant déjà existant |
| 422 | Échec lecture OCR |

---

### 1.4 Récupérer un étudiant par ID

**Endpoint:** `GET /api/students/{id}`

**Exemple:**
```bash
GET http://localhost:8080/api/students/4
```

---

### 1.5 Vérifier si un étudiant existe

**Endpoint:** `GET /api/students/exists/{cnie}`

**Exemple:**
```bash
GET http://localhost:8080/api/students/exists/Z683653
```

**Réponse:**
```json
true
```

---

### 1.6 Mettre à jour un étudiant

**Endpoint:** `PUT /api/students/{id}`

**Body:**
```json
{
    "firstName": "Salma",
    "lastName": "Chiboub",
    "email": "nouveau@email.com"
}
```

---

### 1.7 Supprimer un étudiant

**Endpoint:** `DELETE /api/students/{id}`

**Exemple:**
```bash
DELETE http://localhost:8080/api/students/5
```

**Réponse:** `204 No Content`

---

## 2. Course Service Endpoints

### 2.1 Lister tous les cours

**Endpoint:** `GET /api/courses`

**Exemple:**
```bash
GET http://localhost:8080/api/courses
```

**Réponse (200 OK):**
```json
[
    {
        "id": 1,
        "title": "Python Fundamentals",
        "description": "Apprenez les bases de Python",
        "credits": 5,
        "imageUrl": "http://localhost:8082/api/courses/images/...",
        "createdAt": "2026-05-24T10:00:00"
    },
    {
        "id": 2,
        "title": "Spring Boot Masterclass",
        "description": "Maîtrisez Spring Boot",
        "credits": 6,
        "imageUrl": "http://localhost:8082/api/courses/images/...",
        "createdAt": "2026-05-24T10:30:00"
    }
]
```

---

### 2.2 Récupérer un cours par ID

**Endpoint:** `GET /api/courses/{id}`

**Exemple:**
```bash
GET http://localhost:8080/api/courses/1
```

**Réponse (200 OK):**
```json
{
    "id": 1,
    "title": "Python Fundamentals",
    "description": "Apprenez les bases de Python",
    "credits": 5,
    "imageUrl": "http://localhost:8082/api/courses/images/...",
    "createdAt": "2026-05-24T10:00:00"
}
```

---

### 2.3 Créer un cours (avec image)

**Endpoint:** `POST /api/courses`

**Content-Type:** `multipart/form-data`

**Form Data:**
| Champ | Type | Description |
|-------|------|-------------|
| title | String | Titre du cours |
| description | String | Description |
| credits | int | Nombre de crédits |
| image | File | Image illustrative |

**Exemple (curl):**
```bash
curl -X POST http://localhost:8080/api/courses \
  -F "title=Java Avancé" \
  -F "description=Cours Java niveau avancé" \
  -F "credits=5" \
  -F "image=@/chemin/vers/image.jpg"
```

---

### 2.4 Mettre à jour un cours

**Endpoint:** `PUT /api/courses/{id}`

**Content-Type:** `multipart/form-data`

---

### 2.5 Supprimer un cours

**Endpoint:** `DELETE /api/courses/{id}`

**Exemple:**
```bash
DELETE http://localhost:8080/api/courses/3
```

**Réponse:** `204 No Content`

---

### 2.6 Rechercher des cours

**Endpoint:** `GET /api/courses/search?keyword={keyword}`

**Exemple:**
```bash
GET http://localhost:8080/api/courses/search?keyword=Python
```

---

## 3. Enrollment Service Endpoints

### 3.1 Inscrire un étudiant à un cours

**Endpoint:** `POST /api/enrollments`

**Content-Type:** `multipart/form-data`

**Form Data:**
| Champ | Type | Description |
|-------|------|-------------|
| studentCnie | String | CNIE de l'étudiant |
| firstName | String | Prénom (si nouvel étudiant) |
| lastName | String | Nom (si nouvel étudiant) |
| email | String | Email (si nouvel étudiant) |
| courseId | Long | ID du cours |
| idCard | File | Carte d'identité (optionnel) |

**Exemple (curl):**
```bash
curl -X POST http://localhost:8080/api/enrollments \
  -F "studentCnie=Z683653" \
  -F "firstName=Salma" \
  -F "lastName=Chiboub" \
  -F "email=salma@email.com" \
  -F "courseId=1" \
  -F "idCard=@/chemin/vers/carte.jpg"
```

**Réponse (201 Created):**
```json
{
    "enrollmentId": 5,
    "studentCnie": "Z683653",
    "courseName": "Python Fundamentals",
    "enrollmentDate": "2026-05-24T10:30:00",
    "deletable": true
}
```

**Erreurs:**
| Code | Cause |
|------|-------|
| 400 | Limite de 3 étudiants atteinte |
| 400 | Déjà inscrit à ce cours |
| 400 | Cours ou étudiant non trouvé |

---

### 3.2 Dashboard - Liste des inscriptions d'un étudiant

**Endpoint:** `GET /api/enrollments/student/{cnie}`

**Exemple:**
```bash
GET http://localhost:8080/api/enrollments/student/Z683653
```

**Réponse (200 OK):**
```json
[
    {
        "enrollmentId": 5,
        "studentCnie": "Z683653",
        "courseName": "Python Fundamentals",
        "enrollmentDate": "2026-05-24T10:30:00",
        "deletable": true
    },
    {
        "enrollmentId": 2,
        "studentCnie": "Z683653",
        "courseName": "Spring Boot Masterclass",
        "enrollmentDate": "2026-05-22T14:20:00",
        "deletable": false
    }
]
```

**Note:** `deletable: true` signifie que l'inscription peut être annulée (moins de 24h)

---

### 3.3 Annuler une inscription (règle des 24h)

**Endpoint:** `DELETE /api/enrollments/{id}?cnie={cnie}`

**Paramètres:**
| Nom | Type | Description |
|-----|------|-------------|
| id | Path Variable | ID de l'inscription |
| cnie | Query Parameter | CNIE de l'étudiant (pour vérification) |

**Exemple:**
```bash
DELETE http://localhost:8080/api/enrollments/5?cnie=Z683653
```

**Réponse:** `204 No Content`

**Erreurs:**
| Code | Cause |
|------|-------|
| 400 | Plus de 24h depuis l'inscription |
| 400 | L'inscription n'appartient pas à l'étudiant |
| 404 | Inscription non trouvée |

---

### 3.4 Vérifier les places disponibles

**Endpoint:** `GET /api/enrollments/course/{courseId}/slots`

**Exemple:**
```bash
GET http://localhost:8080/api/enrollments/course/1/slots
```

**Réponse:**
```json
2
```
(2 places restantes sur 3)

---

### 3.5 Vérifier si étudiant est inscrit à un cours

**Endpoint:** `GET /api/enrollments/check?studentId={studentId}&courseId={courseId}`

**Exemple:**
```bash
GET http://localhost:8080/api/enrollments/check?studentId=4&courseId=1
```

**Réponse:**
```json
true
```

---

### 3.6 Compter le nombre d'inscriptions pour un cours

**Endpoint:** `GET /api/enrollments/course/{courseId}/count`

**Exemple:**
```bash
GET http://localhost:8080/api/enrollments/course/1/count
```

**Réponse:**
```json
1
```

---

## Formats de réponse d'erreur

Toutes les erreurs retournent un JSON structuré :

```json
{
    "timestamp": "2026-05-24T10:30:00",
    "status": 400,
    "error": "Enrollment Error",
    "message": "Description de l'erreur"
}
```

### Codes HTTP utilisés

| Code | Signification |
|------|---------------|
| 200 | Succès (GET) |
| 201 | Créé (POST) |
| 204 | Pas de contenu (DELETE) |
| 400 | Erreur métier (limite, doublon, âge) |
| 404 | Ressource non trouvée |
| 409 | Conflit (étudiant déjà existant) |
| 500 | Erreur serveur interne |

---

## Démarrage des services

### Ordre de démarrage obligatoire :

```bash
# 1. Student Service (port 8081)
cd student-service
mvn spring-boot:run

# 2. Course Service (port 8082)
cd course-service
mvn spring-boot:run

# 3. Enrollment Service (port 8083)
cd enrollment-service
mvn spring-boot:run

# 4. Gateway Service (port 8080)
cd gateway-service
mvn spring-boot:run
```

### Vérification que tout fonctionne :

```bash
# Tester le Gateway
curl http://localhost:8080/api/courses
```

---

## Technologies utilisées

- Spring Boot 3.2.11
- Spring Cloud Gateway 2023.0.2
- Spring Data JPA
- MySQL
- Tesseract OCR
- Maven

---

## Auteur

Projet d'architecture microservices
```

---

**Ce README.md documente tous les endpoints de ton API Gateway. Tu veux que je l'adapte ou que j'ajoute autre chose ?**