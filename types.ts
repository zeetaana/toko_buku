import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  coverUrl: string;
  category: string;
  price: string;
}

export interface Article {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  imageUrl: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  comment: string;
  rating: number;
  avatarUrl: string;
}

export interface Category {
  id: string;
  title: string;
  count: number;
  icon: React.ReactNode;
}