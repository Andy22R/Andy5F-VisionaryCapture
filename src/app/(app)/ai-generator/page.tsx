"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { LoaderCircle } from "lucide-react";

import {
  generateVideoIdeas,
  type GenerateVideoIdeasInput,
} from "@/ai/flows/generate-video-ideas";
import {
  generatePhotoConcepts,
  type GeneratePhotoConceptsInput,
} from "@/ai/flows/generate-photo-concepts";
import {
  generateCaptionsAndStoryboards,
  type GenerateCaptionsAndStoryboardsInput,
} from "@/ai/flows/generate-captions-and-storyboards";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

// Video Idea Generator
function VideoIdeaGenerator() {
  const { register, handleSubmit, reset } = useForm<GenerateVideoIdeasInput>();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string[]>([]);

  const onSubmit: SubmitHandler<GenerateVideoIdeasInput> = async (data) => {
    setLoading(true);
    setResult([]);
    const response = await generateVideoIdeas(data);
    setResult(response.videoIdeas);
    setLoading(false);
    reset();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Video Idea Generator</CardTitle>
        <CardDescription>Describe your topic and let AI spark some creativity for your next video.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="videoDescription">Video Description</Label>
            <Textarea
              id="videoDescription"
              placeholder="e.g., A short promotional video for a new coffee shop, targeting young professionals."
              {...register("videoDescription", { required: true })}
            />
          </div>
          <Button type="submit" disabled={loading}>
            {loading && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
            Generate Ideas
          </Button>
        </form>
        {loading && (
          <div className="mt-4 flex justify-center">
            <LoaderCircle className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}
        {result.length > 0 && (
          <div className="mt-6 space-y-4">
            <h3 className="font-semibold text-lg">Generated Ideas:</h3>
            <ul className="list-disc list-inside space-y-2 rounded-md border bg-muted/50 p-4">
              {result.map((idea, index) => (
                <li key={index}>{idea}</li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Photo Concept Generator
function PhotoConceptGenerator() {
  const { register, handleSubmit, reset } = useForm<GeneratePhotoConceptsInput>();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string[]>([]);

  const onSubmit: SubmitHandler<GeneratePhotoConceptsInput> = async (data) => {
    setLoading(true);
    setResult([]);
    const response = await generatePhotoConcepts(data);
    setResult(response.concepts);
    setLoading(false);
    reset();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Photo Concept Generator</CardTitle>
        <CardDescription>Need inspiration for a photoshoot? Describe the theme and style you're going for.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="theme">Theme</Label>
                    <Input id="theme" placeholder="e.g., Urban, Nature, Fantasy" {...register("theme", { required: true })} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="style">Style</Label>
                    <Input id="style" placeholder="e.g., Minimalist, Vintage, Cinematic" {...register("style", { required: true })} />
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="details">Specific Details</Label>
                <Textarea id="details" placeholder="e.g., Include a classic car, sunset lighting, model with red dress" {...register("details", { required: true })} />
            </div>
          <Button type="submit" disabled={loading}>
            {loading && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
            Generate Concepts
          </Button>
        </form>
        {loading && (
          <div className="mt-4 flex justify-center">
            <LoaderCircle className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}
        {result.length > 0 && (
          <div className="mt-6 space-y-4">
            <h3 className="font-semibold text-lg">Generated Concepts:</h3>
            <div className="space-y-4">
                {result.map((concept, index) => (
                    <div key={index} className="rounded-md border bg-muted/50 p-4">
                        <p>{concept}</p>
                    </div>
                ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Caption & Storyboard Generator
function CaptionStoryboardGenerator() {
    const { register, handleSubmit, reset } = useForm<GenerateCaptionsAndStoryboardsInput>();
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<{ captions: string; storyboard: string } | null>(null);

    const onSubmit: SubmitHandler<GenerateCaptionsAndStoryboardsInput> = async (data) => {
        setLoading(true);
        setResult(null);
        const response = await generateCaptionsAndStoryboards(data);
        setResult(response);
        setLoading(false);
        reset();
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Caption & Storyboard Generator</CardTitle>
                <CardDescription>Generate engaging social media captions and storyboard ideas for your content.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="topic">Topic</Label>
                        <Input id="topic" placeholder="e.g., Behind the scenes of a wedding shoot" {...register("topic", { required: true })} />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="style">Style</Label>
                            <Input id="style" placeholder="e.g., Humorous, Inspiring, Professional" {...register("style", { required: true })} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="keywords">Keywords</Label>
                            <Input id="keywords" placeholder="e.g., #weddingphotography, #love, #bts" {...register("keywords", { required: true })} />
                        </div>
                    </div>
                    <Button type="submit" disabled={loading}>
                        {loading && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
                        Generate Content
                    </Button>
                </form>
                {loading && (
                    <div className="mt-4 flex justify-center">
                        <LoaderCircle className="h-8 w-8 animate-spin text-primary" />
                    </div>
                )}
                {result && (
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h3 className="font-semibold text-lg mb-2">Generated Captions:</h3>
                            <div className="rounded-md border bg-muted/50 p-4 whitespace-pre-wrap"><p>{result.captions}</p></div>
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg mb-2">Generated Storyboard:</h3>
                            <div className="rounded-md border bg-muted/50 p-4 whitespace-pre-wrap"><p>{result.storyboard}</p></div>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

export default function AIGeneratorPage() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold text-primary">AI Content Generator</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Unleash your creativity with our AI-powered tools.
        </p>
      </div>

      <Tabs defaultValue="video-ideas" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="video-ideas">Video Ideas</TabsTrigger>
          <TabsTrigger value="photo-concepts">Photo Concepts</TabsTrigger>
          <TabsTrigger value="captions-storyboards">Captions & Storyboards</TabsTrigger>
        </TabsList>
        <TabsContent value="video-ideas">
          <VideoIdeaGenerator />
        </TabsContent>
        <TabsContent value="photo-concepts">
          <PhotoConceptGenerator />
        </TabsContent>
        <TabsContent value="captions-storyboards">
          <CaptionStoryboardGenerator />
        </TabsContent>
      </Tabs>
    </div>
  );
}
