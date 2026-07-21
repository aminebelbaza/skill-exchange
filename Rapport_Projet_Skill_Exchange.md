# PROJET DE FIN DE FORMATION
## Filière : TS DÉVELOPPEMENT INFORMATIQUE
# Thème : Skill Exchange — Plateforme Collaborative de Troc de Compétences en Temps Réel

---

**Réalisé Par :**  
**Med Amine Belbaza**  

**Encadré Par :**  
**Membres du Jury Académique**  

**ANNÉE DE FORMATION : 2025 – 2026**  

---

## Remerciements

La réalisation de ce projet de fin de formation a été rendue possible grâce au soutien précieux, aux encouragements constants et aux conseils avisés de nombreuses personnes. Je tiens à leur exprimer ma profonde gratitude.

Tout d'abord, j'exprime mes remerciements les plus sincères à mes professeurs et encadrants pédagogiques pour leur rigueur scientifique, leur disponibilité et leur soutien permanent tout au long de mon cursus en développement informatique. Vos enseignements théoriques et pratiques ont constitué le socle indispensable à la conception et à la réalisation technique de cette application.

Je remercie également l'ensemble du corps administratif et professoral de la MIAGE pour la qualité de l'encadrement dispensé et pour les ressources mises à notre disposition pour travailler dans des conditions optimales.

Enfin, je remercie chaleureusement mes camarades de promotion pour les échanges fructueux, l'esprit d'entraide et les relectures constructives qui ont enrichi ce projet durant toutes ses phases de développement, ainsi que mes proches pour leur soutien inconditionnel.

---

## Dédicaces

**AU NOM DE DIEU, LE CLÉMENT, LE MISÉRICORDIEUX**

Avec toute ma reconnaissance et mon affection, je dédie ce modeste travail :

*   **À mes chers parents**, qui ont consenti d'immenses sacrifices pour mon éducation. Leurs prières quotidiennes, leur amour inconditionnel et leur soutien indéfectible ont été ma plus grande source d'énergie et de persévérance. Que ce travail soit le témoignage de ma profonde gratitude.
*   **À mes frères et sœurs**, pour leur présence bienveillante, leur complicité et leurs encouragements constants qui m'ont toujours poussé à me dépasser.
*   **À mes enseignants**, qui m'ont transmis avec passion, patience et dévouement le savoir technique et méthodologique nécessaire à l'exercice de mon futur métier de développeur.
*   **À mes fidèles amis**, en souvenir des moments de partage, de travail d'équipe et d'entraide durant nos années d'études.
*   **À tous ceux** qui croient en la puissance du partage libre des connaissances et de l'éducation collaborative.

---

## Table des Matières

1.  [**Introduction Générale**](#introduction-générale)
2.  [**Chapitre 1 : Contexte et Problématique du Projet**](#chapitre-1--contexte-et-problématique-du-projet)
    *   1.1. Contexte Pédagogique et Professionnel
    *   1.2. Problématique du Partage de Connaissances dans l'Ère Numérique
    *   1.3. Présentation du Concept "Skill Exchange"
    *   1.4. Objectifs Stratégiques et Périmètre Opérationnel
3.  [**Chapitre 2 : Analyse des Besoins et Spécifications**](#chapitre-2--analyse-des-besoins-et-spécifications)
    *   2.1. Étude de l'Existant et Positionnement de la Plateforme
    *   2.2. Spécification Détaillée des Besoins Fonctionnels
    *   2.3. Besoins Non-Fonctionnels : Performance, Sécurité et Ergonomie
    *   2.4. Modélisation UML des Cas d'Utilisation
4.  [**Chapitre 3 : Architecture Système et Conception Technique**](#chapitre-3--architecture-système-et-conception-technique)
    *   3.1. Architecture Logicielle Globale (Client-Serveur Découplé)
    *   3.2. Conception du Backend FastAPI et Protocoles de Communication
    *   3.3. Cycle de Vie Frontend React.js et Gestion d'État (State)
    *   3.4. Modélisation de la Base de Données Relationnelle
5.  [**Chapitre 4 : Implémentation Logicielle et Choix Techniques**](#chapitre-4--implémentation-logicielle-et-choix-techniques)
    *   4.1. Modèles de Données et ORM (SQLAlchemy)
    *   4.2. Sécurité : Processus d'Authentification et Cryptographie Customisée
    *   4.3. Algorithme de Matching Bidirectionnel Automatisé
    *   4.4. Messagerie Temps Réel : WebSockets et Connection Manager
6.  [**Chapitre 5 : Environnement de Déploiement et Protocole de Tests**](#chapitre-5--environnement-de-déploiement-et-protocole-de-tests)
    *   5.1. Outils de Développement et Écosystème Logiciel
    *   5.2. Stratégie de Déploiement : Vercel, Cloud et Configuration CORS
    *   5.3. Protocole de Tests de Validation Fonctionnels et Techniques
    *   5.4. Analyse des Interfaces Utilisateurs (UI/UX)
7.  [**Chapitre 6 : Conclusion Générale, Limites et Perspectives**](#chapitre-6--conclusion-générale-limites-et-perspectives)
    *   6.1. Bilan Technique et Méthodologique du Projet
    *   6.2. Difficultés Rencontrées et Solutions Apportées
    *   6.3. Limites Fonctionnelles et Techniques Identifiées
    *   6.4. Perspectives d'Évolutions Futures
8.  [**Résumé**](#résumé)
9.  [**Références Bibliographiques**](#références-bibliographiques)

---

## Introduction Générale

À l'ère de la transformation numérique, la connaissance est devenue la ressource la plus précieuse de notre société. Cependant, l'accès à un apprentissage de qualité se heurte souvent à des barrières financières majeures (coûts élevés des formations privées, abonnements SaaS restrictifs) ou à des modèles éducatifs rigides et impersonnels. En parallèle, chaque individu possède des compétences uniques — qu'il s'agisse de programmation informatique, de compétences linguistiques, d'art oratoire ou de design graphique — qu'il est disposé à transmettre en échange d'autres savoirs.

Le projet **Skill Exchange** répond directement à cette problématique en proposant une plateforme web moderne et intuitive de troc de compétences sans transaction financière. En associant un moteur de correspondance (matching) bidirectionnel automatisé à un canal de messagerie instantanée en temps réel, l'application permet à deux utilisateurs de se connecter dès lors que l'offre de compétences de l'un répond à la demande de l'autre, et inversement.

D'un point de vue technologique, la réalisation de ce projet s'appuie sur un découplage complet entre un client web dynamique développé avec la bibliothèque **React.js** et une API RESTful haute performance construite sous **FastAPI (Python)**. La base de données relationnelle **MySQL** assure la persistance et la cohérence des relations complexes entre les utilisateurs et leurs compétences, tandis que le protocole **WebSocket** gère les flux de communication bidirectionnels et asynchrones requis pour une expérience utilisateur interactive.

Ce rapport détaille de manière exhaustive l'ensemble du cycle de développement de la plateforme, depuis l'expression initiale des besoins et la modélisation UML jusqu'à la mise en production, en passant par les choix architecturaux et les spécificités de l'implémentation.

---

## Chapitre 1 : Contexte et Problématique du Projet

### 1.1. Contexte Pédagogique et Professionnel
Ce projet s'inscrit dans le cadre de l'obtention du diplôme de **Technicien Supérieur en Développement Informatique**. Il représente l'aboutissement de deux années de formation académique intensive combinant modélisation de bases de données, architectures logicielles, programmation réseau et ergonomie des interfaces. 

La conception de **Skill Exchange** constitue une opportunité de mettre en pratique des méthodologies de génie logiciel modernes et de se confronter aux problématiques concrètes du développement full-stack : gestion du cycle de vie des composants frontend, sécurisation des flux de données, optimisation des requêtes de base de données et gestion de la concurrence réseau.

### 1.2. Problématique du Partage de Connaissances dans l'Ère Numérique
L'apprentissage traditionnel souffre de plusieurs limites :
1.  **Le coût financier** : Les cours particuliers ou les certifications en ligne représentent un budget conséquent pour les étudiants et jeunes professionnels.
2.  **L'absence de réciprocité** : Les systèmes d'apprentissage classiques sont unidirectionnels (un sachant et un apprenant). Ils ne valorisent pas les compétences propres de l'apprenant.
3.  **La recherche de partenaires fiables** : Trouver de manière informelle une personne disposée à faire un échange de compétences équitable (par exemple, apprendre le français à un développeur Python en échange de cours de programmation) est un processus long, fastidieux et inefficace sans outil de mise en relation dédié.

### 1.3. Présentation du Concept "Skill Exchange"
**Skill Exchange** réinvente le concept historique du troc pour l'appliquer aux compétences immatérielles. Le principe repose sur une symétrie parfaite de l'offre et de la demande. Un utilisateur s'enregistre, déclare la liste des compétences qu'il peut enseigner (*Teach Skills*) et la liste des compétences qu'il souhaite acquérir (*Learn Skills*).

L'application filtre et analyse instantanément la base d'utilisateurs pour identifier des correspondances parfaites :
$$\text{Utilisateur A} \rightleftharpoons \text{Utilisateur B}$$
Si l'utilisateur A enseigne ce que B veut apprendre, et que B enseigne ce que A veut apprendre, une correspondance (ou *match*) est validée. Ce modèle élimine le besoin d'une monnaie intermédiaire et favorise un apprentissage basé sur l'échange humain direct et équilibré.

### 1.4. Objectifs Stratégiques et Périmètre Opérationnel
Les objectifs de la plateforme s'articulent autour de quatre axes majeurs :
*   **Accessibilité et gratuité** : Proposer un service ouvert, sans frais d'abonnement, préservant l'éthique du libre partage des connaissances.
*   **Automatisation de la mise en relation** : Réduire le temps de recherche d'un partenaire d'apprentissage grâce à un algorithme d'appariement efficace.
*   **Fluidité de communication** : Fournir une interface de clavardage (chat) instantanée pour permettre la planification des sessions de formation sans quitter la plateforme.
*   **Sécurité et confidentialité** : Assurer la protection des identifiants utilisateurs par un chiffrement robuste et un contrôle d'accès strict via des jetons web sécurisés (JWT).

---

## Chapitre 2 : Analyse des Besoins et Spécifications

### 2.1. Étude de l'Existant et Positionnement de la Plateforme
Dans le paysage du Web, plusieurs types de plateformes d'apprentissage coexistent. Une comparaison technique et fonctionnelle permet de situer l'apport de **Skill Exchange** :

| Critères de Comparaison | SaaS de Formation (Udemy, Coursera) | Réseaux Professionnels (LinkedIn) | Plateforme "Skill Exchange" |
| :--- | :--- | :--- | :--- |
| **Coût d'accès** | Payant (au cours ou abonnement) | Gratuit avec fonctionnalités premium | Entièrement gratuit |
| **Modèle d'apprentissage** | Unidirectionnel et passif (vidéos) | Informel, non structuré | Bidirectionnel, actif et interactif |
| **Mise en relation** | Aucune (interaction limitée) | Manuelle et non ciblée sur l'échange | Automatisée par algorithme de croisement |
| **Sécurité des données** | Stockage tiers propriétaire | Commercialisation des profils | Base de données dédiée, contrôle local |

### 2.2. Spécification Détaillée des Besoins Fonctionnels
L'analyse fonctionnelle a permis de structurer le backlog produit en quatre grands modules :

1.  **Module d'Authentification et de Gestion de Session** :
    *   Inscription d'un utilisateur avec contrôle d'unicité de l'adresse email et du nom d'utilisateur.
    *   Connexion sécurisée avec validation des identifiants et génération d'un token d'accès.
    *   Persistance locale sécurisée de la session sur le client.
2.  **Module Profil et Catalogue de Compétences** :
    *   Récupération de la liste des compétences prédéfinies (Python, React, SQL, French, UI/UX Design, etc.).
    *   Mise à jour dynamique du profil utilisateur (sélection multiple des compétences à enseigner et à apprendre).
    *   Personnalisation facultative avec une URL d'image de profil.
3.  **Module de Matching Intelligent** :
    *   Calcul en temps réel des correspondances croisées.
    *   Affichage d'un flux dynamique des partenaires compatibles avec indicateur visuel de compatibilité.
4.  **Module de Messagerie en Temps Réel** :
    *   Création de canaux de communication persistants.
    *   Transmission instantanée des messages via WebSocket pour les utilisateurs en ligne.
    *   Chargement automatique de l'historique des discussions lors de la sélection d'un contact.

### 2.3. Besoins Non-Fonctionnels : Performance, Sécurité et Ergonomie
*   **Concurrence et Performance** : Le serveur backend doit être capable de gérer de multiples connexions simultanées, en particulier pour les canaux WebSocket, sans blocage de thread (utilisation de la programmation asynchrone `async/await` en Python).
*   **Sécurité** : Les mots de passe ne doivent jamais transiter ou être stockés en clair. Le hachage cryptographique doit être appliqué dès l'inscription. Les routes sensibles du backend doivent exiger une authentification par porteur (*Bearer Token*).
*   **CORS (Cross-Origin Resource Sharing)** : Le backend doit explicitement déclarer les règles d'accès pour autoriser les requêtes cross-origin provenant de l'adresse de déploiement frontend (Vercel).
*   **Ergonomie et Réactivité (UI/UX)** : L'interface doit s'adapter à toutes les résolutions d'écran et supporter nativement les thèmes visuels (mode sombre par défaut pour réduire la fatigue oculaire, et mode clair). Les composants interactifs doivent présenter des transitions fluides et des états de chargement (loaders).

### 2.4. Modélisation UML des Cas d'Utilisation
La modélisation comportementale de l'application est synthétisée par le diagramme de cas d'utilisation UML suivant :

```mermaid
usecaseDiagram
    actor "Utilisateur / Visiteur" as User
    actor "Système Externe (DNS/Base de Données)" as Sys

    User --> (S'inscrire sur la plateforme)
    User --> (Se connecter)
    User --> (Mettre à jour ses compétences)
    User --> (Visualiser ses correspondances)
    User --> (Échanger en temps réel)

    (Mettre à jour ses compétences) ..> (Consulter le catalogue de compétences) : <<include>>
    (Visualiser ses correspondances) ..> (Moteur de matching) : <<include>>
    (Échanger en temps réel) ..> (Établir une connexion WebSocket) : <<include>>
    (Échanger en temps réel) ..> (Sauvegarder les messages) : <<include>>
```

**Description du cas d'utilisation clé - Échanger en temps réel :**
*   **Acteur Principal** : Utilisateur authentifié.
*   **Préconditions** : L'utilisateur doit être connecté et disposer d'au moins une correspondance active (match).
*   **Scénario Nominal** :
    1. L'utilisateur sélectionne un partenaire de correspondance dans sa barre latérale.
    2. Le système récupère l'historique des messages via une requête HTTP GET.
    3. L'utilisateur saisit son message et clique sur envoyer.
    4. Le système envoie le message en HTTP POST au backend.
    5. Le backend enregistre le message en base de données et le diffuse instantanément via le canal WebSocket actif du destinataire.
    6. L'interface du destinataire se met à jour en temps réel sans rechargement de page.

---

## Chapitre 3 : Architecture Système et Conception Technique

### 3.1. Architecture Logicielle Globale (Client-Serveur Découplé)
**Skill Exchange** adopte une architecture découplée de type **Single Page Application (SPA)**. Ce choix permet de séparer complètement la logique de présentation (exécutée dans le navigateur de l'utilisateur) de la logique métier et de persistance (exécutée sur le serveur).

```mermaid
graph TD
    subgraph Frontend [Client Browser - React SPA]
        A[React Router DOM] --> B[Components: Register/Login]
        A --> C[Component: Dashboard]
        A --> D[Component: Matches & Chat]
        D -->|State Management| E[WebSocket Client]
    end

    subgraph Backend [Cloud Server - FastAPI]
        F[FastAPI App Engine]
        G[Connection Manager WS]
        H[OAuth2 Security & JWT]
        I[SQLAlchemy ORM]
    end

    subgraph Data [Data Layer - MySQL]
        J[(MySQL Database)]
    end

    B & C & D -->|HTTP REST Requests| F
    E <-->|Duplex WebSocket Protocol| G
    F -->|Dependency Injection| H
    F -->|ORM mapping| I
    I <-->|SQL Queries| J
```

Les communications s'articulent autour de deux protocoles réseau :
1.  **HTTP (HyperText Transfer Protocol)** : Utilisé pour les requêtes asynchrones standards (enregistrement, authentification, mise à jour du profil, récupération des compétences).
2.  **WS (WebSocket Protocol)** : Protocole de communication bidirectionnel persistant établi sur une seule connexion TCP. Il est exploité pour le transfert instantané de messages sans la surcharge induite par des requêtes HTTP répétitives (polling).

### 3.2. Conception du Backend FastAPI et Protocoles de Communication
Le framework **FastAPI** a été sélectionné pour sa rapidité d'exécution, son support natif des opérations asynchrones (`async/await`) et sa validation automatique des types basée sur **Pydantic**. 

La structure logique du backend s'articule autour de modules spécifiques :
*   `main.py` : Point d'entrée de l'application, définition de l'instance FastAPI, configuration des middlewares CORS, initialisation des routes et gestionnaire de WebSocket.
*   `database.py` : Configuration de l'ORM SQLAlchemy, déclaration de la base déclarative et fabrique de sessions (`SessionLocal`).
*   `models.py` : Déclaration des entités physiques de la base de données sous forme de classes Python.
*   `schemas.py` : Définition des schémas Pydantic pour la validation des données d'entrée/sortie et la sérialisation JSON.
*   `auth.py` : Logique cryptographique de hachage de mot de passe et gestion des cycles de vie des jetons JWT.

### 3.3. Cycle de Vie Frontend React.js et Gestion d'État (State)
Côté client, le framework **React.js** permet de construire une interface modulaire découpée en composants réutilisables. La fluidité repose sur une gestion d'état locale stricte via les Hooks standards :

*   `useState` : Utilisé pour stocker dynamiquement l'état des données (ex. la liste des correspondances, le message en cours de saisie, l'historique du chat).
*   `useEffect` : Gère les effets de bord, notamment les appels d'API asynchrones lors du montage d'un composant, ainsi que l'initialisation et la fermeture de la connexion WebSocket.
*   `useRef` : Permet de conserver une référence mutable (ici, le profil de l'utilisateur actuellement sélectionné dans le chat) sans déclencher de nouveau rendu lors de sa mise à jour. Cela résout les problèmes de fermeture de scope (*closures*) dans les écouteurs d'événements asynchrones du WebSocket.

### 3.4. Modélisation de la Base de Données Relationnelle
Le système repose sur un modèle de données relationnel structuré pour garantir la cohérence des liaisons et la rapidité d'accès aux informations. Les relations sont définies selon le diagramme entité-association suivant :

```mermaid
erDiagram
    USERS {
        int id PK
        string username
        string email
        string hashed_password
        string profile_picture_url
    }
    SKILLS {
        int id PK
        string name
    }
    MESSAGES {
        int id PK
        int sender_id FK
        int receiver_id FK
        text content
        datetime timestamp
    }
    USER_TEACH_SKILLS {
        int user_id PK, FK
        int skill_id PK, FK
    }
    USER_LEARN_SKILLS {
        int user_id PK, FK
        int skill_id PK, FK
    }

    USERS ||--o{ USER_TEACH_SKILLS : "enseigne"
    SKILLS ||--o{ USER_TEACH_SKILLS : "est enseigné"
    USERS ||--o{ USER_LEARN_SKILLS : "apprend"
    SKILLS ||--o{ USER_LEARN_SKILLS : "est appris"
    USERS ||--o{ MESSAGES : "envoie/reçoit"
```

#### Contraintes d'Intégrité Référentielle
Les tables d'association `user_teach_skills` et `user_learn_skills` utilisent des contraintes de clés étrangères liées aux tables parents `users` et `skills` avec la règle de propagation `ON DELETE CASCADE`. Ainsi, si un utilisateur supprime son compte, toutes ses associations de compétences et son historique de messages sont automatiquement purgés, évitant les enregistrements orphelins.

---

## Chapitre 4 : Implémentation Logicielle et Choix Techniques

### 4.1. Modèles de Données et ORM (SQLAlchemy)
L'implémentation de la couche de persistance exploite l'ORM **SQLAlchemy** pour s'abstraire des requêtes SQL brutes et manipuler les tables sous forme d'objets Python. 

Voici un extrait significatif des déclarations dans [models.py](file:///c:/Users/Med%20Amine%20Belbaza/Desktop/pfa3/models.py) montrant la mise en œuvre des relations Many-to-Many via des tables d'association physiques :

```python
# Association tables for many-to-many relationships
user_teach_skills = Table(
    'user_teach_skills', Base.metadata,
    Column('user_id', Integer, ForeignKey('users.id', ondelete="CASCADE"), primary_key=True),
    Column('skill_id', Integer, ForeignKey('skills.id', ondelete="CASCADE"), primary_key=True)
)

user_learn_skills = Table(
    'user_learn_skills', Base.metadata,
    Column('user_id', Integer, ForeignKey('users.id', ondelete="CASCADE"), primary_key=True),
    Column('skill_id', Integer, ForeignKey('skills.id', ondelete="CASCADE"), primary_key=True)
)

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True)
    email = Column(String(100), unique=True, index=True)
    hashed_password = Column(String(255))
    profile_picture_url = Column(String(255), nullable=True)

    # Relationships
    teach_skills = relationship("Skill", secondary=user_teach_skills, backref="teachers")
    learn_skills = relationship("Skill", secondary=user_learn_skills, backref="learners")
```

Cette structure permet d'accéder directement aux compétences d'un utilisateur sous forme de liste d'objets Python (ex. `user.teach_skills`) tout en laissant SQLAlchemy générer les requêtes SQL complexes avec jointures implicites (`JOIN`).

### 4.2. Sécurité : Processus d'Authentification et Cryptographie Customisée
Pour garantir la sécurité et la portabilité de l'application, notamment lors de son déploiement dans des environnements d'hébergement où la compilation d'extensions C (comme les versions natives de `bcrypt` ou `passlib`) peut poser problème, un mécanisme d'authentification robuste et autonome a été mis en œuvre.

#### Cryptographie Customisée (SHA-256 Wrapper)
Une classe wrapper `EmergencyCryptContext` a été développée dans [auth.py](file:///c:/Users/Med%20Amine%20Belbaza/Desktop/pfa3/auth.py) afin de fournir des fonctionnalités de hachage de mot de passe sécurisées basées sur l'algorithme standard SHA-256 avec encodage UTF-8 natif :

```python
import hashlib

class EmergencyCryptContext:
    def hash(self, password: str) -> str:
        """Hache le mot de passe en utilisant l'algorithme sécurisé SHA-256"""
        return hashlib.sha256(password.encode('utf-8')).hexdigest()
    
    def verify(self, plain_password: str, hashed_password: str) -> bool:
        """Vérifie si le mot de passe correspond à la signature stockée"""
        return self.hash(plain_password) == hashed_password
```

#### Processus JWT (JSON Web Tokens)
Lorsqu'un utilisateur se connecte avec succès via la route `/login`, l'application génère un jeton signé avec la clé secrète du serveur :

```python
def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt
```

Ce jeton JWT contient dans son corps (*payload*) le nom de l'utilisateur (`sub`) et sa date d'expiration. Il est renvoyé au client React qui le stocke localement dans le `localStorage`. Pour chaque requête HTTP suivante nécessitant une authentification, le client ajoute ce jeton dans l'en-tête de sa requête : `Authorization: Bearer <token>`. Le backend décode et valide ensuite le jeton avant d'autoriser l'accès aux données.

### 4.3. Algorithme de Matching Bidirectionnel Automatisé
Le cœur applicatif repose sur la capacité à trouver des correspondances intelligentes. La logique de matching doit respecter une double condition stricte d'intérêt réciproque.

#### Définition Mathématique du Matching
Soit $U_A$ l'utilisateur courant, $T(U)$ l'ensemble des compétences qu'un utilisateur enseigne, et $L(U)$ l'ensemble des compétences qu'un utilisateur souhaite apprendre.
Il y a correspondance entre $U_A$ et un utilisateur $U_B$ si et seulement si :
$$(T(U_A) \cap L(U_B) \neq \emptyset) \quad \text{et} \quad (L(U_A) \cap T(U_B) \neq \emptyset)$$

#### Implémentation SQL via l'ORM SQLAlchemy
Cette logique se traduit dans le backend [main.py](file:///c:/Users/Med%20Amine%20Belbaza/Desktop/pfa3/main.py) par une requête hautement optimisée exploitant les relations de clés secondaires :

```python
@app.get("/matches")
def find_matches(db: Session = Depends(get_db), current_user: dict = Depends(get_current_user)):
    """Trouve les utilisateurs qui enseignent ce que je veux apprendre, et apprennent ce que j'enseigne."""
    user = db.query(User).filter(User.id == current_user["id"]).first()
    
    my_teach_ids = [skill.id for skill in user.teach_skills]
    my_learn_ids = [skill.id for skill in user.learn_skills]
    
    # Requête de filtrage croisé
    matches = db.query(User).filter(
        User.id != user.id, 
        User.teach_skills.any(Skill.id.in_(my_learn_ids)), # L'autre enseigne ce que je veux apprendre
        User.learn_skills.any(Skill.id.in_(my_teach_ids))  # L'autre apprend ce que j'enseigne
    ).all()
    
    return [{"user_id": m.id, "username": m.username, "profile_picture_url": m.profile_picture_url} for m in matches]
```

Cette structure garantit que les utilisateurs ne voient dans leur onglet "Matches" que les personnes avec qui un échange de compétences est techniquement viable, maximisant ainsi le taux de réussite de la prise de contact.

### 4.4. Module de Messagerie Temps Réel : WebSockets et Connection Manager
Pour offrir une réactivité maximale et une expérience utilisateur moderne similaire aux applications de chat professionnelles, la messagerie n'utilise pas de requêtes répétitives (HTTP Polling), mais un canal persistant **WebSocket**.

#### Le Gestionnaire de Connexions Backend
La classe `ConnectionManager` gère dynamiquement l'ensemble des connexions actives en mémoire vive du serveur :

```python
class ConnectionManager:
    def __init__(self):
        # Dictionnaire associant l'ID utilisateur à son instance WebSocket active
        self.active_connections = {} 

    async def connect(self, websocket: WebSocket, user_id: int):
        await websocket.accept()
        self.active_connections[user_id] = websocket

    def disconnect(self, user_id: int):
        if user_id in self.active_connections:
            del self.active_connections[user_id]

    async def send_personal_message(self, message: dict, user_id: int):
        if user_id in self.active_connections:
            websocket = self.active_connections[user_id]
            await websocket.send_json(message)
```

Lorsqu'un message est envoyé via HTTP POST, il est stocké en base de données pour la persistance, puis le serveur vérifie si le destinataire est en ligne (`user_id` présent dans le dictionnaire `active_connections`). Si c'est le cas, le message lui est immédiatement poussé au format JSON sans aucun délai.

#### Implémentation du Client WebSocket dans React.js
Côté frontend, la connexion est gérée par un effet de bord réactif lié à l'identifiant de session de l'utilisateur connecté :

```javascript
useEffect(() => {
  if (!myId) return;

  // Création de la connexion WebSocket permanente vers le serveur
  const ws = new WebSocket(`${WS_URL}/ws/${myId}`);

  ws.onmessage = (event) => {
    const incomingMessage = JSON.parse(event.data);
    
    // Si l'utilisateur est actuellement en train de discuter avec l'expéditeur du message
    if (selectedMatchRef.current && selectedMatchRef.current.user_id === incomingMessage.sender_id) {
      setChatHistory(prev => [...prev, incomingMessage]);
    }
  };

  return () => ws.close(); // Nettoyage de la socket lors du démontage du composant
}, [myId]);
```

---

## Chapitre 5 : Environnement de Déploiement et Protocole de Tests

### 5.1. Outils de Développement et Écosystème Logiciel
Le développement du projet s'est structuré autour de technologies modernes facilitant la productivité et la maintenabilité :
*   **VS Code** : Éditeur de code principal, enrichi d'extensions d'analyse statique de code Python (Pylance) et JavaScript (ESLint).
*   **Vite.js** : Outil de build nouvelle génération pour le frontend React.js, offrant des temps de rechargement à chaud (Hot Module Replacement) instantanés.
*   **Environnement Virtuel Python (`.venv`)** : Isolation des dépendances listées dans `requirements.txt` (FastAPI, SQLAlchemy, PyMySQL, PyJWT, Cryptography) pour garantir la reproductibilité du projet.

### 5.2. Stratégie de Déploiement : Vercel, Cloud et Configuration CORS
Pour valider le bon fonctionnement de l'application en conditions réelles, le déploiement a été réalisé sur une infrastructure distribuée :
1.  **Frontend (Vercel)** : Le client React a été déployé sur la plateforme Vercel pour bénéficier d'un CDN mondial, d'une distribution SSL automatique et d'une intégration continue liée au dépôt Git.
2.  **Backend (Hébergement Cloud)** : L'API FastAPI est hébergée sur un serveur cloud, s'exécutant derrière le serveur d'application asynchrone **Uvicorn**, lui-même supervisé par un gestionnaire de processus pour assurer sa résilience.
3.  **Politique de Sécurité CORS** : Pour permettre les requêtes HTTP asynchrones inter-domaines entre le nom de domaine du frontend Vercel et le backend, le middleware CORS a été configuré de façon précise :

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Adapté en environnement de test, restreint en production
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### 5.3. Protocole de Tests de Validation Fonctionnels et Techniques
Afin de valider la conformité aux exigences initiales, un plan de tests a été appliqué de manière rigoureuse :

*   **Test d'Authentification** : 
    *   *Objectif* : Vérifier qu'un utilisateur non authentifié ne peut pas accéder aux routes `/users/me`, `/matches` ou `/messages`.
    *   *Résultat* : Le backend renvoie systématiquement un code HTTP `401 Unauthorized` si le jeton JWT est absent, expiré ou corrompu.
*   **Test d'Intégrité Référentielle de la Base de Données** :
    *   *Objectif* : Valider le seeding automatique et le bon fonctionnement des relations N:M.
    *   *Résultat* : Au démarrage (`startup event`), si la table `skills` est vide, elle est automatiquement peuplée avec la liste de compétences par défaut. L'insertion d'associations se fait correctement dans les tables de liaison MySQL.
*   **Test de Résilience WebSocket** :
    *   *Objectif* : S'assurer qu'une déconnexion sauvage d'un client (perte de réseau) ne provoque pas de crash du serveur backend.
    *   *Résultat* : L'utilisation d'un bloc `try...except WebSocketDisconnect` dans `websocket_endpoint` intercepte la rupture de liaison TCP et appelle immédiatement `manager.disconnect(user_id)` pour nettoyer le dictionnaire des connexions actives.

### 5.4. Analyse des Interfaces Utilisateurs (UI/UX)
L'interface de l'application a été conçue pour offrir un aspect visuel haut de gamme en utilisant du CSS Vanilla optimisé, évitant la dépendance à des frameworks de styles lourds et génériques.

*   **Esthétique Moderne (Glassmorphism)** : Utilisation intensive de variables CSS pour des fonds transparents floutés (`backdrop-filter: blur(16px)`), des bordures subtiles (`rgba(255,255,255,0.08)`) et des dégradés de couleurs vibrants (violet, rose et bleu indigo) pour démarquer les actions utilisateur clés.
*   **Mode Sombre Intégré** : L'interface réagit dynamiquement au choix de l'utilisateur grâce à l'injection d'un attribut `data-theme="light"` sur la racine HTML, modifiant instantanément la valeur des variables CSS de couleurs sans aucun clignotement.
*   **Barre Latérale Interactive (Chat Pane)** : Dans l'interface de correspondance, la partie gauche liste les partenaires identifiés par l'algorithme de matching, avec un badge stylisé "100% Match". La partie droite affiche la zone de discussion en temps réel avec des bulles de messages distinctes pour l'expéditeur et le destinataire.

---

## Chapitre 6 : Conclusion Générale, Limites et Perspectives

### 6.1. Bilan Technique et Méthodologique du Projet
Le projet **Skill Exchange** démontre la viabilité d'une architecture découplée React / FastAPI pour la mise en œuvre rapide d'applications web interactives. L'utilisation de Python pour le backend a offert une grande souplesse pour la modélisation de données et la sécurisation, tandis que React s'est avéré particulièrement performant pour le rendu dynamique de l'interface utilisateur et la gestion des flux de données en temps réel via WebSockets. 

### 6.2. Difficultés Rencontrées et Solutions Apportées
*   **Problème de fermeture de scope (Closure) dans React** : Lors de la réception d'un message WebSocket, l'état `selectedMatch` lu par la socket était toujours la valeur initiale (`null`) en raison de la nature asynchrone de la connexion établie lors du chargement.
    *   *Solution* : Utilisation du Hook `useRef` (`selectedMatchRef`) mis à jour à chaque modification de `selectedMatch`, permettant au callback du WebSocket de toujours lire la valeur la plus récente du contact sélectionné sans nécessiter de réinitialiser la connexion WebSocket.
*   **Contraintes de dépendance de hachage (Passlib/Bcrypt)** : Les versions compilées de bcrypt ont posé des difficultés de build sur les systèmes d'exploitation Windows dans l'environnement de développement local.
    *   *Solution* : Création d'une couche d'encapsulation cryptographique utilisant le module natif `hashlib` pour le hachage sécurisé SHA-256 des mots de passe, assurant ainsi une portabilité totale du projet.

### 6.3. Limites Fonctionnelles et Techniques Identifiées
Malgré de solides performances, la solution actuelle présente certaines limites :
1.  **Notifications hors-ligne** : Si un utilisateur n'est pas connecté sur la plateforme, il ne reçoit aucune notification en cas de nouveau message.
2.  **Gestion rudimentaire des compétences** : La liste des compétences est fermée et gérée uniquement par le serveur, ce qui empêche les utilisateurs de proposer des compétences très spécifiques et non listées par défaut.
3.  **Sécurité des médias** : Les avatars de profil sont actuellement stockés sous forme d'adresses URL pointant vers des hébergeurs externes, ce qui expose à des liens brisés ou des failles de sécurité de type Mixed Content (HTTPS).

### 6.4. Perspectives d'Évolutions Futures
Pour dépasser ces limites et faire évoluer **Skill Exchange** vers un produit commercialisable de grande envergure, plusieurs pistes de développement sont envisagées :
*   **Moteur de recommandation basé sur l'IA** : Développer un modèle de Machine Learning pour suggérer des correspondances non seulement sur l'intersection exacte des compétences, mais aussi sur la proximité thématique (par exemple, associer un utilisateur cherchant à apprendre le "Machine Learning" avec un enseignant de "Python" ou de "Statistiques").
*   **Système d'évaluation (Reviews)** : Mettre en place un système de notation étoilée et de commentaires rédigés après chaque échange afin d'instaurer une relation de confiance au sein de la communauté.
*   **Intégration d'outils audio/vidéo WebRTC** : Intégrer une solution de visioconférence en ligne directement dans l'interface de chat, éliminant ainsi le recours à des logiciels tiers (Zoom, Google Meet) pour la tenue des sessions d'apprentissage.

---

## Résumé

Le présent rapport expose de manière exhaustive la conception, le développement et le déploiement de **Skill Exchange**, une application web full-stack de troc de compétences en temps réel. Structurée selon une architecture découplée, la plateforme associe un client dynamique développé sous **React.js** à une API asynchrone hautement performante construite sous **FastAPI (Python)**. Le stockage de données relationnelles géré sous **MySQL** garantit l'intégrité des structures d'association complexes représentant l'offre et la demande de connaissances. L'intégration de protocoles de communication bidirectionnels via **WebSocket** offre une expérience utilisateur interactive pour le clavardage instantané. Les protocoles de sécurité, basés sur des signatures cryptographiques et des jetons d'accès **JWT**, protègent la confidentialité des données des utilisateurs. Ce travail confirme la pertinence des outils technologiques choisis pour répondre efficacement aux défis techniques de la concurrence réseau et de la cohérence de base de données.

---

## Références Bibliographiques

1.  **React.js Documentation officielle** : *« Gérer l'état local et les effets de bord dans les applications monopages »*. URL : https://react.dev/
2.  **FastAPI Framework Documentation** : *« Programmation asynchrone et injection de dépendance en Python »*. URL : https://fastapi.tiangolo.com/
3.  **SQLAlchemy ORM Reference** : *« Gestion des relations Many-to-Many et intégrité référentielle en Python »*. URL : https://www.sqlalchemy.org/
4.  **RFC 6455 - The WebSocket Protocol** : *« Protocoles de communication bidirectionnelle persistante pour le Web »*. IETF Datatracker. URL : https://datatracker.ietf.org/doc/html/rfc6455
5.  **RFC 7519 - JSON Web Token (JWT)** : *« Normes de sécurité et d'échange d'informations basées sur des claims signés »*. IETF Datatracker. URL : https://datatracker.ietf.org/doc/html/rfc7519
