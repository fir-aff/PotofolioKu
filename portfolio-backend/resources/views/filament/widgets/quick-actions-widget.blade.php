<x-filament-widgets::widget>
    <x-filament::section>
        <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h2 class="text-base font-semibold text-gray-950 dark:text-white">
                    Aksi Cepat Portofolio
                </h2>
                <p class="text-sm text-gray-500 dark:text-gray-400">
                    Pintasan untuk mengelola konten utama dan meninjau tampilan frontend.
                </p>
            </div>

            <div class="flex flex-wrap items-center gap-2">
                <x-filament::button
                    tag="a"
                    :href="$createProjectUrl"
                    icon="heroicon-o-plus-circle"
                    color="primary"
                >
                    Tambah Proyek
                </x-filament::button>

                <x-filament::button
                    tag="a"
                    :href="$profileUrl"
                    icon="heroicon-o-user-circle"
                    color="gray"
                >
                    Edit Profile Settings
                </x-filament::button>

                <x-filament::button
                    tag="a"
                    :href="$messagesUrl"
                    icon="heroicon-o-envelope"
                    :color="$unreadMessages > 0 ? 'warning' : 'gray'"
                >
                    Pesan Masuk{{ $unreadMessages > 0 ? " ({$unreadMessages})" : '' }}
                </x-filament::button>

                <x-filament::button
                    tag="a"
                    :href="$frontendUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    icon="heroicon-o-arrow-top-right-on-square"
                    color="info"
                    outlined
                >
                    Lihat Website Frontend
                </x-filament::button>
            </div>
        </div>
    </x-filament::section>
</x-filament-widgets::widget>
