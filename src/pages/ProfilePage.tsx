import React, { useState } from 'react';
import profileImage from '../assets/images/louky.jpg';

import { 
  Package, Heart,  MapPin, 
  Award, Trophy, Star, Target, TrendingUp, 
   CheckCircle, Edit, 
   Users, Globe, BookOpen,
  Code, Coffee, Camera,  Gamepad2,
  Book, GraduationCap, Briefcase, Zap,
  Sparkles, Crown, Diamond, Target as TargetIcon,
  BarChart, TrendingUp as TrendingUpIcon, Rocket,
  Brain, Cpu,  Cloud, Server,
   Palette, Music2,  HeartHandshake, ArrowRight
} from 'lucide-react';

const ProfilePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const personalInfo = {
    name: 'Abdelaziz Mahamat Louky',
    title: 'Développeur Full-Stack & Designer UX/UI',
    location: 'Yaoundé, Cameroun - Quartier Obili',
    email: 'abdelazizmahamatbenloukoumi@gmail.com',
    phone: '+237 694 666 740',
    memberSince: '2023',
    status: 'Actif',
    level: 'Gold Elite'
  };

  const stats = [
    { icon: Heart, value: '24', label: 'Projets Favoris', color: 'text-rose-400', progress: 85 },
    { icon: Package, value: '18', label: 'Projets Livrés', color: 'text-emerald-400', progress: 90 },
    { icon: Award, value: 'Gold Elite', label: 'Niveau Expert', color: 'text-gold', progress: 95 },
    { icon: Trophy, value: '98%', label: 'Satisfaction Client', color: 'text-cyan-400', progress: 98 },
  ];

  const skills = [
    { name: 'React/Next.js', level: 95, icon: Code },
    { name: 'TypeScript', level: 90, icon: Cpu },
    { name: 'UI/UX Design', level: 88, icon: Palette },
    { name: 'Backend (Node)', level: 85, icon: Server },
    { name: 'DevOps', level: 80, icon: Cloud },
    { name: 'IA/ML', level: 75, icon: Brain }
  ];

  const projects = [
    { 
      id: '#PROJ-001', 
      name: 'Plateforme E-commerce Luxe', 
      date: 'Jan 2024', 
      status: 'Complété',
      tech: ['React', 'TypeScript', 'Tailwind'],
      impact: 'Augmentation 150% des ventes'
    },
    { 
      id: '#PROJ-002', 
      name: 'SaaS Analytics', 
      date: 'Dec 2023', 
      status: 'En production',
      tech: ['Next.js', 'Python', 'PostgreSQL'],
      impact: '300+ utilisateurs actifs'
    },
    { 
      id: '#PROJ-003', 
      name: 'Application Mobile', 
      date: 'Nov 2023', 
      status: 'En développement',
      tech: ['React Native', 'Firebase'],
      impact: 'Pré-lancement réussi'
    }
  ];

  const certifications = [
    { name: 'React Certified Developer', issuer: 'Meta', date: '2024', icon: Diamond },
    { name: 'AWS Solutions Architect', issuer: 'Amazon', date: '2023', icon: Cloud },
    { name: 'UI/UX Design Expert', issuer: 'Google', date: '2023', icon: Palette },
    { name: 'TypeScript Mastery', issuer: 'Microsoft', date: '2023', icon: Code }
  ];

  const passions = [
    { icon: Coffee, name: 'Café spécialité', description: 'Expert en méthodes d\'extraction' },
    { icon: Camera, name: 'Photographie', description: 'Portraits & paysages urbains' },
    { icon: Music2, name: 'Production musicale', description: 'Beatmaking & sound design' },
    { icon: Book, name: 'Lecture technique', description: 'Architecture logicielle' },
    { icon: Gamepad2, name: 'Game Dev', description: 'Développement de jeux indie' },
    { icon: Globe, name: 'Voyages tech', description: 'Conférences & meetups' }
  ];

  const goals = [
    { year: '2024', goal: 'Senior Developer chez FAANG', progress: 75, icon: TargetIcon },
    { year: '2025', goal: 'Lead Technical Architect', progress: 50, icon: BarChart },
    { year: '2026', goal: 'CTO/Founder Startup', progress: 25, icon: Rocket },
    { year: '2030', goal: 'Tech Philanthropist', progress: 10, icon: HeartHandshake }
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="container-luxe">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section - Personnalisée */}
          <div className="glass-card-intense p-8 mb-8 relative overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-champagne/5 to-amber-900/5" />
            
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 relative z-10">
              {/* Avatar Premium */}
              <div className="relative group">
                <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-gold/50 animate-float-gentle">
               <img 
                src={profileImage} 
                alt="Abdelaziz Mahamat Louky"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                
                {/* Badges autour de l'avatar */}
                <div className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-gradient-to-br from-gold to-champagne flex items-center justify-center animate-pulse-gentle">
                  <Crown className="w-6 h-6 text-noir" />
                </div>
                <div className="absolute -bottom-2 -left-2 w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-noir" />
                </div>
                <div className="absolute bottom-2 right-2 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                  <Star className="w-4 h-4 text-noir" />
                </div>
              </div>

              {/* Informations personnelles */}
              <div className="flex-1 text-center lg:text-left">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-6">
                  <div>
                    {/* Nom et titre */}
                    <div className="mb-4">
                      <h1 className="text-4xl lg:text-5xl font-display mb-2">
                        <span className="text-blanc">{personalInfo.name.split(' ')[0]}</span>{' '}
                        <span className="text-gradient-gold">{personalInfo.name.split(' ').slice(1).join(' ')}</span>
                      </h1>
                      <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-gold/20 to-champagne/20 border border-gold/30">
                        <Sparkles className="w-4 h-4 text-gold mr-2" />
                        <span className="text-gold font-semibold">{personalInfo.title}</span>
                      </div>
                    </div>

                    {/* Localisation */}
                    <div className="flex items-center justify-center lg:justify-start space-x-6 mb-6">
                      <div className="flex items-center space-x-3 text-blanc/80">
                        <MapPin className="w-5 h-5 text-gold" />
                        <div>
                          <div className="font-medium">{personalInfo.location}</div>
                          <div className="text-sm text-blanc/60">📍 Tech Hub de l'Afrique Centrale</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3 text-blanc/80">
                        <Globe className="w-5 h-5 text-gold" />
                        <div>
                          <div className="font-medium">Afrique - Europe - Amérique</div>
                          <div className="text-sm text-blanc/60">🌍 Clientèle internationale</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bouton édition */}
                  <button className="btn-outline-gold mt-6 lg:mt-0 group">
                    <Edit className="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform" />
                    Optimiser le profil
                  </button>
                </div>

                {/* Stats rapides */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  <div className="text-center p-4 rounded-xl bg-white/5">
                    <div className="text-2xl font-bold text-gold mb-1">{personalInfo.memberSince}</div>
                    <div className="text-sm text-blanc/60">Année d'adhésion</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-white/5">
                    <div className="text-2xl font-bold text-emerald-400 mb-1">{personalInfo.status}</div>
                    <div className="text-sm text-blanc/60">Statut actuel</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-white/5">
                    <div className="text-2xl font-bold text-cyan-400 mb-1">24/7</div>
                    <div className="text-sm text-blanc/60">Disponibilité</div>
                  </div>
                  <div className="text-center p-4 rounded-xl bg-white/5">
                    <div className="text-2xl font-bold text-rose-400 mb-1">FR/EN</div>
                    <div className="text-sm text-blanc/60">Langues maîtrisées</div>
                  </div>
                </div>

                {/* Quote inspirante */}
                <div className="relative p-6 rounded-2xl bg-gradient-to-r from-gold/10 to-transparent border-l-4 border-gold">
                  <Sparkles className="absolute -top-3 -left-3 w-6 h-6 text-gold" />
                  <p className="text-lg font-accent italic text-blanc/90">
                    "Transformer des lignes de code en expériences mémorables, 
                    où l'élégance rencontre la performance."
                  </p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-sm text-gold">— Philosophie de développement</span>
                    <Target className="w-5 h-5 text-gold/60" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats principales */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="glass-card-intense p-8 text-center group hover-lift relative overflow-hidden"
              >
                {/* Fond animé */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-gold/20 to-champagne/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <stat.icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                  
                  <div className="text-4xl font-bold mb-2 text-gradient-gold">{stat.value}</div>
                  <div className="text-blanc/80 font-medium mb-4">{stat.label}</div>
                  
                  {/* Barre de progression */}
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-gold to-champagne rounded-full transition-all duration-1000"
                      style={{ width: `${stat.progress}%` }}
                    />
                  </div>
                  <div className="text-sm text-blanc/60 mt-2">{stat.progress}% d'excellence</div>
                </div>
              </div>
            ))}
          </div>

          {/* Onglets navigation */}
          <div className="mb-12">
            <div className="flex flex-wrap gap-3 border-b border-white/10 pb-6">
              {[
                { id: 'overview', label: 'Aperçu Général', icon: BarChart },
                { id: 'skills', label: 'Compétences Tech', icon: Cpu },
                { id: 'projects', label: 'Projets Récents', icon: Briefcase },
                { id: 'goals', label: 'Objectifs 2024-2030', icon: TargetIcon },
                { id: 'passions', label: 'Passions & Intérêts', icon: Heart },
                { id: 'certifications', label: 'Certifications', icon: Award }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-3 px-6 py-4 rounded-xl font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-gold to-champagne text-noir'
                      : 'bg-white/5 text-blanc/70 hover:text-blanc hover:bg-white/10'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                  {activeTab === tab.id && (
                    <div className="w-2 h-2 bg-noir rounded-full" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Contenu des onglets */}
          <div className="glass-card-intense p-8">
            {/* Aperçu Général */}
            {activeTab === 'overview' && (
              <div className="space-y-12">
                <div>
                  <h2 className="text-3xl font-display mb-8 flex items-center">
                    <Sparkles className="w-8 h-8 text-gold mr-4" />
                    Mon Parcours d'Excellence
                  </h2>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-900/30 to-cyan-900/20">
                        <h3 className="text-xl font-semibold mb-4 flex items-center">
                          <GraduationCap className="w-6 h-6 text-cyan-400 mr-3" />
                          Formation & Évolution
                        </h3>
                        <p className="text-blanc/80 leading-relaxed">
                          Autodidacte passionné depuis 2018, j'ai construit mon expertise à travers 
                          des projets réels, des certifications prestigieuses et une soif constante 
                          d'apprentissage. Mon parcours démontre qu'avec de la détermination, 
                          on peut atteindre l'excellence technique.
                        </p>
                      </div>
                      
                      <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-900/30 to-teal-900/20">
                        <h3 className="text-xl font-semibold mb-4 flex items-center">
                          <TrendingUpIcon className="w-6 h-6 text-emerald-400 mr-3" />
                          Impact & Réalisations
                        </h3>
                        <ul className="space-y-3 text-blanc/80">
                          <li className="flex items-center">
                            <CheckCircle className="w-5 h-5 text-emerald-400 mr-3" />
                            +150% croissance pour clients e-commerce
                          </li>
                          <li className="flex items-center">
                            <CheckCircle className="w-5 h-5 text-emerald-400 mr-3" />
                            300+ utilisateurs sur applications SaaS
                          </li>
                          <li className="flex items-center">
                            <CheckCircle className="w-5 h-5 text-emerald-400 mr-3" />
                            98% de satisfaction client
                          </li>
                        </ul>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-900/30 to-pink-900/20">
                        <h3 className="text-xl font-semibold mb-4 flex items-center">
                          <Zap className="w-6 h-6 text-purple-400 mr-3" />
                          Philosophie de Travail
                        </h3>
                        <p className="text-blanc/80 leading-relaxed">
                          Je crois en un développement centré sur l'utilisateur, où chaque ligne de code 
                          a un but. Mon approche combine élégance visuelle, performance technique et 
                          scalabilité. Je transforme les idées complexes en interfaces intuitives.
                        </p>
                      </div>
                      
                      <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-900/30 to-orange-900/20">
                        <h3 className="text-xl font-semibold mb-4 flex items-center">
                          <Users className="w-6 h-6 text-amber-400 mr-3" />
                          Vision 2030
                        </h3>
                        <p className="text-blanc/80 leading-relaxed">
                          D'ici 2030, je vise à établir un hub technologique en Afrique Centrale, 
                          mentorer la prochaine génération de développeurs et contribuer à des projets 
                          open-source d'impact mondial.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Compétences Techniques */}
            {activeTab === 'skills' && (
              <div>
                <h2 className="text-3xl font-display mb-8 flex items-center">
                  <Cpu className="w-8 h-8 text-gold mr-4" />
                  Arsenal Technologique
                </h2>
                
                <div className="space-y-8">
                  {skills.map((skill, index) => (
                    <div key={index} className="group">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/20 to-champagne/20 flex items-center justify-center">
                            <skill.icon className="w-6 h-6 text-gold" />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold">{skill.name}</h3>
                            <div className="text-sm text-blanc/60">Expertise confirmée</div>
                          </div>
                        </div>
                        <div className="text-2xl font-bold text-gold">{skill.level}%</div>
                      </div>
                      
                      <div className="relative h-3 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold to-champagne rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                      </div>
                      
                      <div className="flex justify-between text-sm text-blanc/60 mt-2">
                        <span>Débutant</span>
                        <span>Intermédiaire</span>
                        <span>Avancé</span>
                        <span className="text-gold">Expert</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Projets Récents */}
            {activeTab === 'projects' && (
              <div>
                <h2 className="text-3xl font-display mb-8 flex items-center">
                  <Briefcase className="w-8 h-8 text-gold mr-4" />
                  Galerie de Réalisations
                </h2>
                
                <div className="space-y-6">
                  {projects.map((project) => (
                    <div 
                      key={project.id}
                      className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-gold/30 transition-all duration-300 group hover-lift"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="flex-1">
                          <div className="flex items-center space-x-4 mb-4">
                            <div className="px-4 py-2 rounded-full bg-gradient-to-r from-gold/20 to-champagne/20">
                              <span className="text-gold font-semibold">{project.id}</span>
                            </div>
                            <span className="text-sm text-blanc/60">{project.date}</span>
                          </div>
                          
                          <h3 className="text-2xl font-display mb-3">{project.name}</h3>
                          
                          <div className="flex flex-wrap gap-3 mb-4">
                            {project.tech.map((tech, i) => (
                              <span 
                                key={i}
                                className="px-3 py-1.5 rounded-full bg-white/5 text-sm hover:bg-white/10 transition-colors"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          
                          <p className="text-blanc/80 flex items-center">
                            <TrendingUp className="w-5 h-5 text-emerald-400 mr-2" />
                            <span className="font-medium">{project.impact}</span>
                          </p>
                        </div>
                        
                        <div className="flex flex-col items-center space-y-4">
                          <div className={`px-6 py-3 rounded-full ${
                            project.status === 'Complété' 
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : project.status === 'En production'
                              ? 'bg-blue-500/20 text-blue-300'
                              : 'bg-amber-500/20 text-amber-300'
                          }`}>
                            {project.status}
                          </div>
                          
                          <button className="btn-outline-gold whitespace-nowrap">
                            Voir le cas d'étude
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Objectifs 2024-2030 */}
            {activeTab === 'goals' && (
              <div>
                <h2 className="text-3xl font-display mb-8 flex items-center">
                  <TargetIcon className="w-8 h-8 text-gold mr-4" />
                  Feuille de Route Ambition 2030
                </h2>
                
                <div className="relative">
                  {/* Ligne de temps */}
                  <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold via-champagne to-transparent" />
                  
                  <div className="space-y-12 pl-12">
                    {goals.map((goal, index) => (
                      <div key={index} className="relative group">
                        {/* Point sur la timeline */}
                        <div className="absolute -left-16 top-6 w-8 h-8 rounded-full bg-gradient-to-br from-gold to-champagne flex items-center justify-center z-10 group-hover:scale-125 transition-transform">
                          <goal.icon className="w-4 h-4 text-noir" />
                        </div>
                        
                        <div className="glass-card p-8">
                          <div className="flex items-center justify-between mb-6">
                            <div>
                              <div className="text-2xl font-bold text-gold mb-2">{goal.year}</div>
                              <h3 className="text-xl font-semibold">{goal.goal}</h3>
                            </div>
                            <div className="text-3xl font-bold text-gold">{goal.progress}%</div>
                          </div>
                          
                          {/* Barre de progression */}
                          <div className="relative h-4 bg-white/10 rounded-full overflow-hidden mb-4">
                            <div 
                              className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold to-champagne rounded-full transition-all duration-1000"
                              style={{ width: `${goal.progress}%` }}
                            />
                          </div>
                          
                          <div className="flex justify-between text-sm text-blanc/60">
                            <span>Planification</span>
                            <span>Exécution</span>
                            <span>Validation</span>
                            <span>Réalisation</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Passions & Intérêts */}
            {activeTab === 'passions' && (
              <div>
                <h2 className="text-3xl font-display mb-8 flex items-center">
                  <Heart className="w-8 h-8 text-gold mr-4" />
                  Univers Créatif
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {passions.map((passion, index) => (
                    <div 
                      key={index}
                      className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-gold/30 transition-all duration-300 group hover-lift"
                    >
                      <div className="w-16 h-16 mb-6 rounded-xl bg-gradient-to-br from-gold/20 to-champagne/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <passion.icon className="w-8 h-8 text-gold" />
                      </div>
                      
                      <h3 className="text-xl font-semibold mb-3">{passion.name}</h3>
                      <p className="text-blanc/70">{passion.description}</p>
                      
                      <div className="mt-4 pt-4 border-t border-white/10">
                        <div className="text-sm text-gold">Contribution créative</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {activeTab === 'certifications' && (
              <div>
                <h2 className="text-3xl font-display mb-8 flex items-center">
                  <Award className="w-8 h-8 text-gold mr-4" />
                  Accréditations d'Excellence
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {certifications.map((cert, index) => (
                    <div 
                      key={index}
                      className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-gold/30 transition-all duration-300 group"
                    >
                      <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/20 to-champagne/20 flex items-center justify-center">
                            <cert.icon className="w-6 h-6 text-gold" />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold">{cert.name}</h3>
                            <div className="text-sm text-blanc/60">Délivré par {cert.issuer}</div>
                          </div>
                        </div>
                        <div className="px-4 py-2 rounded-full bg-gradient-to-r from-gold/20 to-champagne/20">
                          <span className="text-gold font-semibold">{cert.date}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between pt-6 border-t border-white/10">
                        <span className="text-sm text-blanc/60">Certification vérifiée</span>
                        <CheckCircle className="w-5 h-5 text-emerald-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Call to Action */}
          <div className="mt-12 text-center">
            <div className="glass-card-intense p-12">
              <Sparkles className="w-16 h-16 text-gold mx-auto mb-6 animate-pulse" />
              
              <h2 className="text-4xl font-display mb-6">
                Prêt à créer <span className="text-gradient-gold">l'extraordinaire</span> ensemble ?
              </h2>
              
              <p className="text-xl text-blanc/70 mb-10 max-w-3xl mx-auto">
                Que ce soit pour un projet innovant, un mentorat ou une collaboration 
                technologique, je suis toujours ouvert aux opportunités qui poussent 
                les limites du possible.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <button className="btn-gold group">
                  <span className="flex items-center">
                    Discuter d'un projet
                    <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </span>
                </button>
                
                <button className="px-8 py-4 rounded-full border-2 border-white/20 hover:border-gold text-blanc hover:text-gold transition-all duration-300">
                  <span className="flex items-center">
                    <BookOpen className="mr-3 w-5 h-5" />
                    Voir mon portfolio complet
                  </span>
                </button>
              </div>
              
              <p className="text-sm text-blanc/40 mt-8">
                Réponse garantée sous 24h • Disponibilité mondiale • Confidentialité assurée
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;