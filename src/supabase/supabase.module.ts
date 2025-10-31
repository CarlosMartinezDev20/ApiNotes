import { Module, Global } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Global()
@Module({
    providers: [
        {
            provide: 'SUPABASE_CLIENT',
            useFactory: (config: ConfigService): SupabaseClient => {
                const url = config.get<string>('SUPABASE_URL');
                const key = config.get<string>('SUPABASE_KEY');
                if (!url || !key) throw new Error('Missing SUPABASE_URL or SUPABASE_KEY');
                return createClient(url, key);
            },
            inject: [ConfigService],
        },
    ],
    exports: ['SUPABASE_CLIENT'],
})
export class SupabaseModule { }
