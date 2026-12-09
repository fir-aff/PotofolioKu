<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ExperienceTypeResource\Pages;
use App\Models\ExperienceType;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class ExperienceTypeResource extends Resource
{
    protected static ?string $model = ExperienceType::class;

    protected static ?string $navigationIcon = 'heroicon-o-tag';

    protected static ?string $navigationLabel = 'Experience Types';

    protected static ?string $navigationGroup = 'Pengaturan & Master Data';

    protected static ?int $navigationSort = 3;

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                TextInput::make('name')
                    ->label('Nama Tipe')
                    ->required()
                    ->unique(ignoreRecord: true)
                    ->maxLength(255),
                Select::make('color')
                    ->label('Warna Badge')
                    ->options(ExperienceType::COLOR_OPTIONS)
                    ->default('blue')
                    ->required(),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('name')
                    ->label('Nama Tipe')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('color')
                    ->label('Warna Badge')
                    ->badge()
                    ->formatStateUsing(fn (string $state): string => ExperienceType::COLOR_OPTIONS[$state] ?? $state),
                TextColumn::make('experiences_count')
                    ->label('Jumlah Experience')
                    ->counts('experiences')
                    ->sortable(),
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListExperienceTypes::route('/'),
            'create' => Pages\CreateExperienceType::route('/create'),
            'edit' => Pages\EditExperienceType::route('/{record}/edit'),
        ];
    }
}
