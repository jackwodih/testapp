'use client';

import type { Project } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Bot, Globe, Smartphone } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';
import { useState, useEffect } from 'react';

type ProjectCardProps = {
  project: Project;
};

const typeIcons = {
  Web: <Globe className="h-4 w-4" />,
  Mobile: <Smartphone className="h-4 w-4" />,
  API: <Bot className="h-4 w-4" />,
};

const statusColors = {
  Succès: 'bg-green-500',
  Échec: 'bg-red-500',
  'En cours': 'bg-blue-500 animate-pulse',
};

export function ProjectCard({ project }: ProjectCardProps) {
  const logo = PlaceHolderImages.find((img) => img.id === project.logo);
  const [timeAgo, setTimeAgo] = useState('');

  useEffect(() => {
    setTimeAgo(formatDistanceToNow(new Date(project.lastRun.date), { addSuffix: true, locale: fr }));
  }, [project.lastRun.date]);

  return (
    <Card className="flex flex-col h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="flex flex-row items-start gap-4">
        {logo && (
          <Image
            src={logo.imageUrl}
            alt={`Logo de ${project.name}`}
            width={64}
            height={64}
            className="rounded-lg border"
            data-ai-hint={logo.imageHint}
          />
        )}
        <div className="flex-1 overflow-hidden">
          <CardTitle className="text-xl font-headline truncate">{project.name}</CardTitle>
          <CardDescription className="mt-1 line-clamp-2">{project.description}</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          {typeIcons[project.type]}
          <span>{project.type}</span>
          <span className="text-gray-300">•</span>
          <span>{project.scenarioCount} scénarios</span>
        </div>
      </CardContent>
      <CardFooter>
        <div className="flex items-center justify-between w-full text-sm">
          <Badge variant={project.lastRun.status === 'Échec' ? 'destructive' : 'secondary'} className="flex items-center gap-2">
            <span className={cn('h-2 w-2 rounded-full', statusColors[project.lastRun.status])}></span>
            {project.lastRun.status}
          </Badge>
          <span className="text-muted-foreground">
            {timeAgo || '...'}
          </span>
        </div>
      </CardFooter>
    </Card>
  );
}
