<?php

namespace App\Filament\Resources;

use App\Filament\Resources\SkillResource\Pages;
use App\Filament\Resources\SkillResource\RelationManagers;
use App\Models\Skill;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Section;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;

class SkillResource extends Resource
{
    protected static ?string $model = Skill::class;

    protected static ?string $navigationIcon = 'heroicon-o-wrench';

    protected static ?string $navigationGroup = 'Portofolio';

    protected static ?int $navigationSort = 3;

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                TextInput::make('name')
                    ->required()
                    ->maxLength(255),
                Select::make('category')
                    ->options([
                        'Hard Skill' => 'Hard Skill',
                        'Soft Skill' => 'Soft Skill',
                        'Tools' => 'Tools',
                    ])
                    ->required(),
                Section::make('Icon Skill')
                    ->description('Upload file icon (drag & drop atau pilih file) atau tempel kode SVG secara langsung.')
                    ->schema([
                        FileUpload::make('icon_file')
                            ->label('Upload / Drag & Drop File Icon')
                            ->disk('public')
                            ->directory('skills')
                            ->acceptedFileTypes([
                                'image/svg+xml',
                                'image/png',
                                'image/jpeg',
                                'image/webp',
                                'image/gif',
                                'image/x-icon',
                                'image/vnd.microsoft.icon',
                            ])
                            ->maxSize(2048)
                            ->imagePreviewHeight('80')
                            ->helperText('Mendukung SVG, PNG, JPG, WEBP, GIF, atau ICO (maks. 2MB).')
                            ->columnSpanFull(),
                        Textarea::make('icon_svg')
                            ->label('Atau Paste Kode SVG')
                            ->rows(5)
                            ->placeholder('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">...</svg>')
                            ->helperText('Opsional: tempel kode SVG langsung jika tidak mengupload file.')
                            ->columnSpanFull(),
                    ]),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('name')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('category')
                    ->badge()
                    ->searchable()
                    ->sortable(),
            ])
            ->filters([
                SelectFilter::make('category')
                    ->options([
                        'Hard Skill' => 'Hard Skill',
                        'Soft Skill' => 'Soft Skill',
                        'Tools' => 'Tools',
                    ]),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getRelations(): array
    {
        return [
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListSkills::route('/'),
            'create' => Pages\CreateSkill::route('/create'),
            'edit' => Pages\EditSkill::route('/{record}/edit'),
        ];
    }
}
