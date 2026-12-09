<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ExperienceResource\Pages;
use App\Filament\Resources\ExperienceResource\RelationManagers;
use App\Models\Experience;
use App\Models\ExperienceType;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Filament\Forms\Components\Section;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\Select;
use Filament\Tables\Columns\TextColumn;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class ExperienceResource extends Resource
{
    protected static ?string $model = Experience::class;

    protected static ?string $navigationIcon = 'heroicon-o-briefcase';

    protected static ?string $navigationGroup = 'Portofolio';

    protected static ?int $navigationSort = 2;

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
            TextInput::make('title_role')->required(),
            TextInput::make('company_organization')->required(),
            Select::make('experience_type_id')
                ->label('Type')
                ->relationship('experienceType', 'name')
                ->searchable()
                ->preload()
                ->required()
                ->createOptionForm([
                    TextInput::make('name')
                        ->label('Nama Tipe')
                        ->required()
                        ->unique('experience_types', 'name')
                        ->maxLength(255),
                    Select::make('color')
                        ->label('Warna Badge')
                        ->options(ExperienceType::COLOR_OPTIONS)
                        ->default('blue')
                        ->required(),
                ])
                ->editOptionForm([
                    TextInput::make('name')
                        ->label('Nama Tipe')
                        ->required()
                        ->unique('experience_types', 'name', ignoreRecord: true)
                        ->maxLength(255),
                    Select::make('color')
                        ->label('Warna Badge')
                        ->options(ExperienceType::COLOR_OPTIONS)
                        ->required(),
                ]),
            DatePicker::make('start_date')->required(),
            DatePicker::make('end_date')->label('End Date (Kosongkan jika masih berlangsung)'),
            Textarea::make('description')
                ->required()
                ->columnSpanFull(),
            Section::make('Bahasa Inggris (Opsional)')
                ->description('Opsional: isi jika ingin menampilkan versi Bahasa Inggris. Jika dikosongkan, frontend otomatis fallback ke teks utama.')
                ->collapsible()
                ->schema([
                    TextInput::make('title_role_en')
                        ->label('Role / Jabatan (EN)')
                        ->maxLength(255),
                    Textarea::make('description_en')
                        ->label('Deskripsi (EN)')
                        ->columnSpanFull(),
                ]),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('title_role')->searchable(),
                TextColumn::make('company_organization')->searchable(),
                TextColumn::make('experienceType.name')
                    ->label('Type')
                    ->badge(),
                TextColumn::make('start_date')->date(),
            ])
            ->filters([
                //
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
            'index' => Pages\ListExperiences::route('/'),
            'create' => Pages\CreateExperience::route('/create'),
            'edit' => Pages\EditExperience::route('/{record}/edit'),
        ];
    }
}
