import Login from '@/components/frm-login';
import { supabase } from '@/lib/supabase';
import { JwtPayload } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import 'react-native-url-polyfill/auto';

export default function Auth() {
  const [claims, setClaims] = useState<JwtPayload | null>(null);

  useEffect(() => {
    
    supabase.auth.getClaims().then(({ data }) => {
      setClaims(data as JwtPayload | null);
    });


    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      supabase.auth.getClaims().then(({ data }) => {
        setClaims(data as JwtPayload | null);
      });
    });

   
    return () => subscription.unsubscribe();
  }, []);

  return (
    <View>
      <Login />
      {claims && <Text>{claims.sub}</Text>}
    </View>
  );
}