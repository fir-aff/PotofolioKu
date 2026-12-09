<?php

namespace App\Filament\Widgets;

use App\Filament\Resources\AchievementResource;
use App\Filament\Resources\ExperienceResource;
use App\Filament\Resources\MessageResource;
use App\Filament\Resources\ProfileSettingResource;
use App\Filament\Resources\ProjectResource;
use App\Filament\Resources\SkillResource;
use App\Models\Achievement;
use App\Models\Experience;
use App\Models\ExperienceType;
use App\Models\Message;
use App\Models\ProfileSetting;
use App\Models\Project;
use App\Models\ProjectCategory;
use App\Models\Skill;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class PortfolioStatsOverview extends BaseWidget
{
    protected static ?int $sort = 2;

    protected function getStats(): array
    {
        $totalProjects = Project::count();
        $featuredProjects = Project::where('is_featured', true)->count();

        $totalExperiences = Experience::count();
        $experienceTypesCount = ExperienceType::count();

        $totalSkills = Skill::count();
        $totalAchievements = Achievement::count();

        $totalMessages = Message::count();
        $unreadMessages = Message::where('is_read', false)->count();

        $profile = ProfileSetting::first();
        $projectCategoriesCount = ProjectCategory::count();

        return [
            Stat::make('Projects', $totalProjects)
                ->description("{$featuredProjects} proyek unggulan (featured)")
                ->descriptionIcon('heroicon-m-star')
                ->color('primary')
                ->url(ProjectResource::getUrl('index')),

            Stat::make('Experiences', $totalExperiences)
                ->description("{$experienceTypesCount} tipe pengalaman terdaftar")
                ->descriptionIcon('heroicon-m-briefcase')
                ->color('info')
                ->url(ExperienceResource::getUrl('index')),

            Stat::make('Skills', $totalSkills)
                ->description('Hard Skill, Soft Skill & Tools')
                ->descriptionIcon('heroicon-m-wrench-screwdriver')
                ->color('success')
                ->url(SkillResource::getUrl('index')),

            Stat::make('Achievements', $totalAchievements)
                ->description('Penghargaan & sertifikasi')
                ->descriptionIcon('heroicon-m-trophy')
                ->color('warning')
                ->url(AchievementResource::getUrl('index')),

            Stat::make('Messages', $totalMessages)
                ->description($unreadMessages > 0 ? "{$unreadMessages} pesan belum dibaca" : 'Semua pesan sudah dibaca')
                ->descriptionIcon($unreadMessages > 0 ? 'heroicon-m-envelope' : 'heroicon-m-envelope-open')
                ->color($unreadMessages > 0 ? 'danger' : 'success')
                ->url(MessageResource::getUrl('index')),

            $this->buildProfileStat($profile, $projectCategoriesCount),
        ];
    }

    private function buildProfileStat(?ProfileSetting $profile, int $projectCategoriesCount): Stat
    {
        if (! $profile) {
            return Stat::make('Profile & Master Data', 'Belum Diatur')
                ->description("{$projectCategoriesCount} kategori proyek • Klik untuk atur profil")
                ->descriptionIcon('heroicon-m-exclamation-triangle')
                ->color('danger')
                ->url(ProfileSettingResource::getUrl('index'));
        }

        $hasAvatar = filled($profile->avatar_url);
        $hasCv = filled($profile->cv_url);
        $statusLabel = $profile->is_open_to_work ? 'Open to Work' : 'Not Available';
        $completeness = ($hasAvatar ? 'Foto ✓' : 'Foto ✗') . ' • ' . ($hasCv ? 'CV PDF ✓' : 'CV PDF ✗');

        return Stat::make('Profile & Master Data', $statusLabel)
            ->description("{$completeness} • {$projectCategoriesCount} Kategori")
            ->descriptionIcon($hasAvatar && $hasCv ? 'heroicon-m-check-badge' : 'heroicon-m-user-circle')
            ->color($hasAvatar && $hasCv ? 'success' : 'warning')
            ->url(ProfileSettingResource::getUrl('edit', ['record' => $profile]));
    }
}
