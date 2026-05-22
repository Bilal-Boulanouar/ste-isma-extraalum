import salle1 from '../../assets/images/projects/salle-de-football/salle-ben-teyeb/1.jpeg';
import salle2 from '../../assets/images/projects/salle-de-football/salle-ben-teyeb/2.jpeg';
import salle3 from '../../assets/images/projects/salle-de-football/salle-ben-teyeb/3.jpeg';

import ecole from '../../assets/images/projects/ecoles/ecole.jpg';
import cuisine from '../../assets/images/projects/cuisines/cuisine.jpg';
import salleB from '../../assets/images/projects/salle-de-baine/salleB.jpg';
import salleF from '../../assets/images/projects/salle-de-football/salleF.jpg';
import escalier from '../../assets/images/projects/escaliers/escalier.jpg';
import facade from '../../assets/images/projects/facades/facade.jpg';

import cuisine1 from '../../assets/images/products/cuisines/3.jpeg';
import cuisine2 from '../../assets/images/products/cuisines/2.jpeg';
import cuisine3 from '../../assets/images/products/cuisines/1.jpeg';

import salleB1 from '../../assets/images/products/SallesDeBaine/2.jpeg';
import salleB2 from '../../assets/images/products/SallesDeBaine/4.jpeg';
import salleB3 from '../../assets/images/products/SallesDeBaine/6.jpeg';

import facade1 from '../../assets/images/products/murs/1.jpeg';
import facade2 from '../../assets/images/products/murs/2.jpeg';
import facade3 from '../../assets/images/products/murs/5.jpeg';

import escalier1 from '../../assets/images/products/escaliers/1.jpeg';
import escalier2 from '../../assets/images/products/escaliers/2.jpeg';
import escalier3 from '../../assets/images/products/escaliers/3.jpeg';

import ecoleR1 from '../../assets/images/projects/ecoles/ecole-errich/1.jpeg';
import ecoleR2 from '../../assets/images/projects/ecoles/ecole-errich/2.jpeg';
import ecoleR3 from '../../assets/images/projects/ecoles/ecole-errich/3.jpeg';
import ecoleR4 from '../../assets/images/projects/ecoles/ecole-errich/4.jpeg';
import ecoleR5 from '../../assets/images/projects/ecoles/ecole-errich/5.jpeg';

export const projectsData = [
  //ecoles
  {
  id: "ecole-errich",
  category: "Écoles",
  title: "École primaire Errich",
  images: [
    ecoleR1,
    ecoleR2,
    ecoleR3,
    ecoleR4,
    ecoleR5,
  ],
  description: "Projet moderne réalisé pour l'École primaire Errih avec finition aluminium de haute qualité.",
  duration: "30 Jours",
  technique: "Installation aluminium et vitrage sécurisé"
},
  //escalier
  {
  id: "escalier-villa-fes",
  category: "escaliers",
  title: "Escalier Villa Fès",
  images: [
    escalier2,
  ],
  description: "Escalier moderne en aluminium avec garde-corps vitré.",
  duration: "20 Jours",
  technique: "Structure aluminium renforcée"
},

{
  id: "escalier-duplex-rabat",
  category: "escaliers",
  title: "Escalier Duplex Rabat",
  images: [
    escalier1,
  ],
  description: "Escalier intérieur design avec finitions contemporaines.",
  duration: "25 Jours",
  technique: "Profilés aluminium premium"
},

{
  id: "escalier-exterieur-casa",
  category: "escaliers",
  title: "Escalier Extérieur Casablanca",
  images: [
    escalier3,
  ],
  description: "Escalier extérieur résistant avec structure moderne.",
  duration: "18 Jours",
  technique: "Aluminium traité anti-corrosion"
},
//facades
{
  id: "facade-immeuble-fes",
  category: "facades",
  title: "Façade Immeuble Fès",
  images: [
    facade1
  ],
  description: "Façade moderne en aluminium avec vitrage haute performance.",
  duration: "2 Mois",
  technique: "Mur rideau aluminium"
},

{
  id: "facade-commerciale-rabat",
  category: "facades",
  title: "Façade Commerciale Rabat",
  images: [
    facade2
  ],
  description: "Habillage moderne de façade pour espace commercial.",
  duration: "45 Jours",
  technique: "Vitrage extérieur collé"
},

{
  id: "facade-villa-meknes",
  category: "facades",
  title: "Façade Villa Meknès",
  images: [
    facade3
  ],
  description: "Façade élégante avec design contemporain et finitions premium.",
  duration: "1 Mois",
  technique: "Façade aluminium sur mesure"
},
  //salle de football
  {
    id: "salle-ben-teyeb",
    category: "salles-de-football",
    title: "Salle-ben-teyeb",
    images: [
      salle1,
      salle2,
      salle3
    ],
    description: "Réalisation complète des structures aluminium pour la salle de football Ben Teyeb avec finitions modernes et haute résistance.",
    duration: "4 Mois",
    technique: "Structures aluminium renforcées & vitrage sécurisé"
  },

  // CATEGORY: CUISINES
  {
    id: "cuisine-moderne-fes",
    category: "cuisines",
    title: "Cuisine Résidence Fès ",
    images: [
      cuisine1,
    ],
    description: "Cuisine moderne en aluminium effet bois avec finitions premium.",
    duration: "25 Jours",
    technique: "Profilé spécial cuisine anti-humidité"
  },
  {
    id: "cuisine-villa-moderne",
    category: "cuisines",
    title: "Cuisine Villa Moderne",
    images: [
      cuisine2,
    ],
    description: "Cuisine contemporaine en aluminium avec rangement optimisé et design élégant.",
    duration: "20 Jours",
    technique: "Structure aluminium résistante à l’humidité"
  },
  {
    id: "cuisine-appartement-luxe",
    category: "cuisines",
    title: "Cuisine Appartement Luxe",
    images: [
      cuisine3,
    ],
    description: "Cuisine sur mesure avec finitions modernes et matériaux de haute qualité.",
    duration: "30 Jours",
    technique: "Profilés aluminium premium & vitrage décoratif"
  },

  // CATEGORY: salles-de-baine 
  {
  id: "salle-bain-villa-fes",
  category: "salles-de-baine",
  title: "Salle de Bain Villa Fès",
  images: [
    salleB1,
  ],
  description: "Salle de bain moderne avec vitrage aluminium et finitions premium.",
  duration: "15 Jours",
  technique: "Structure aluminium anti-humidité"
},

{
  id: "douche-moderne-rabat",
  category: "salles-de-baine",
  title: "Douche Moderne Rabat",
  images: [
    salleB2,
  ],
  description: "Installation de douche vitrée moderne avec design minimaliste.",
  duration: "12 Jours",
  technique: "Verre sécurisé & profilés aluminium"
},

{
  id: "hamam-villa-meknes",
  category: "salles-de-baine",
  title: "Salle de Bain Villa Meknès",
  images: [
    salleB3,
  ],
  description: "Aménagement élégant de salle de bain avec finitions modernes.",
  duration: "18 Jours",
  technique: "Aluminium premium & vitrage décoratif"
}
];


export const categories = [

  { id: "cuisines", name: "Cuisines", image: cuisine },
  { id: "salles-de-baine", name: "salles-de-baine", image: salleB },
  { id: "salles-de-football", name: "salles-de-football", image: salleF},
  { id: "Écoles", name: "Écoles", image: ecole },
  { id: "facades", name: "facades", image: facade },
  { id: "escaliers", name: "escalier", image: escalier }
];