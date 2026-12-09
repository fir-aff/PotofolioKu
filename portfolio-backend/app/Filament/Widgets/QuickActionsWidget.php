<?php

namespace App\Filament\Widgets;

use App\Filament\Resources\MessageResource;
use App\Filament\Resources\ProfileSettingResource;
use App\Filament\Resources\ProjectResource;
use App\Models\Message;
use App\Models\ProfileSetting;
use Filament\Widgets\Widget;

class QuickActionsWidget extends Widget
{
    protected static string $view = 'filament.widgets.quick-actions-widget';

    protected static ?int $sort = 1;

    protected int|string|array $columnSpan = 'full';

    protected function getViewData(): array
    {
        $profile = ProfileSetting::first();
        $unreadMessages = Message::where('is_read', false)->count();

        return [
            'createProjectUrl' => ProjectResource::getUrl('create'),
            'profileUrl' => $profile
                ? ProfileSettingResource::getUrl('edit', ['record' => $profile])
                : ProfileSettingResource::getUrl('index'),
            'messagesUrl' => MessageResource::getUrl('index'),
            'unreadMessages' => $unreadMessages,
            'frontendUrl' => env('FRONTEND_URL', 'http://localhost:3000'),
        ];
    }
}
