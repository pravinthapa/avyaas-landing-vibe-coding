import React from 'react';
import { Target, Eye, Heart, Users, Award, Globe } from 'lucide-react';
import { Button } from '../components/ui/button';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To democratize education and make quality learning accessible to everyone, everywhere.',
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'To become the world\'s most trusted platform for lifelong learning and skill development.',
    },
    {
      icon: Heart,
      title: 'Our Values',
      description: 'Excellence, innovation, integrity, and student success drive everything we do.',
    },
  ];

  const team = [
    {
      name: 'Rajesh Kumar',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
    },
    {
      name: 'Priya Sharma',
      role: 'Chief Learning Officer',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
    },
    {
      name: 'Amit Patel',
      role: 'Head of Technology',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop',
    },
    {
      name: 'Sneha Reddy',
      role: 'Head of Content',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
    },
  ];

  const achievements = [
    { icon: Users, value: '50,000+', label: 'Active Learners' },
    { icon: Award, value: '500+', label: 'Expert Instructors' },
    { icon: Globe, value: '150+', label: 'Countries Reached' },
  ];

  return (
    <div className="pt-16">
      <section className="bg-gradient-to-br from-purple-50 via-white to-blue-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h1 className="text-5xl font-bold mb-6">About Avyaas</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We're on a mission to transform education and empower millions of learners worldwide 
              with the skills they need to succeed in the digital age.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Founded in 2020, Avyaas began with a simple idea: quality education should be accessible 
                to everyone, regardless of their location or background. What started as a small team of 
                passionate educators has grown into a thriving community of learners and instructors.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Today, we serve over 50,000 students across 150 countries, offering courses in technology, 
                business, creative arts, and more. Our platform combines cutting-edge technology with 
                expert instruction to deliver an unparalleled learning experience.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We believe that education is the key to unlocking human potential, and we're committed 
                to making that potential accessible to all.
              </p>
            </div>
            <div className="animate-fade-in">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop"
                alt="Team collaboration"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl text-center hover:shadow-lg transition-all animate-fade-in group hover:-translate-y-2"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6 group-hover:bg-primary/20 transition-colors">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold mb-4">Our Achievements</h2>
            <p className="text-xl text-gray-600">Making a real impact in education</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center animate-fade-in group hover:scale-105 transition-transform">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-4 group-hover:bg-primary/20 transition-colors">
                  <achievement.icon className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-4xl font-bold mb-2">{achievement.value}</h3>
                <p className="text-gray-600">{achievement.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">Passionate educators and innovators</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden text-center hover:shadow-lg transition-all animate-fade-in group hover:-translate-y-2"
              >
                <div className="overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                  <p className="text-gray-600">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center animate-fade-in">
          <h2 className="text-4xl font-bold mb-4">Join Our Journey</h2>
          <p className="text-xl mb-8 opacity-90">Be part of the education revolution</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
              Start Learning
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Become an Instructor
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
