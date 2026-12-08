<?php

namespace App\Filament\Resources\ProfileSettingResource\Pages;

use App\Filament\Resources\ProfileSettingResource;
use App\Models\ProfileSetting;
use Filament\Actions;
use Filament\Resources\Pages\ListRecords;

class ListProfileSettings extends ListRecords
{
    protected static string $resource = ProfileSettingResource::class;

    public function mount(): void
    {
        parent::mount();

        $profile = ProfileSetting::query()->first();

        if ($profile) {
            $this->redirect(ProfileSettingResource::getUrl('edit', ['record' => $profile]));
        }
    }

    protected function getHeaderActions(): array
    {
        return [
            Actions\CreateAction::make(),
        ];
    }
}
