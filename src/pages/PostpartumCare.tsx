import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BreastfeedingTracker } from '@/components/BreastfeedingTracker';
import { InfantHealthMonitor } from '@/components/InfantHealthMonitor';
import { PostpartumMoodTracker } from '@/components/PostpartumMoodTracker';
import { BabyProfileSetup } from '@/components/BabyProfileSetup';
import { VaccinationSchedule } from '@/components/VaccinationSchedule';
import { useAuth } from '@/components/AuthProvider';
import { Baby, Heart, Activity, Brain, Shield, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export default function PostpartumCare() {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8">
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate('/dashboard')}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Postpartum & Baby Care
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive care for new mothers and their babies. Track feeding, health, mood, and development.
            </p>
          </div>
        </div>

        <Tabs defaultValue="setup" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-5 max-w-4xl mx-auto">
            <TabsTrigger value="setup" className="flex items-center gap-2">
              <Baby className="h-4 w-4" />
              <span className="hidden sm:inline">Setup</span>
            </TabsTrigger>
            <TabsTrigger value="feeding" className="flex items-center gap-2">
              <Heart className="h-4 w-4" />
              <span className="hidden sm:inline">Feeding</span>
            </TabsTrigger>
            <TabsTrigger value="health" className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              <span className="hidden sm:inline">Health</span>
            </TabsTrigger>
            <TabsTrigger value="mood" className="flex items-center gap-2">
              <Brain className="h-4 w-4" />
              <span className="hidden sm:inline">Mood</span>
            </TabsTrigger>
            <TabsTrigger value="vaccines" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span className="hidden lg:inline">Vaccines</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="setup">
            <BabyProfileSetup />
          </TabsContent>

          <TabsContent value="feeding">
            <BreastfeedingTracker />
          </TabsContent>

          <TabsContent value="health">
            <InfantHealthMonitor />
          </TabsContent>

          <TabsContent value="mood">
            <PostpartumMoodTracker />
          </TabsContent>

          <TabsContent value="vaccines">
            <div className="max-w-4xl mx-auto">
              {user && <VaccinationSchedule userId={user.id} />}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}