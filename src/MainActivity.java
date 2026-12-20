package dj.nidaa.app;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(NidaaWidgetPlugin.class);
        super.onCreate(savedInstanceState);
        // Barre d'état : sous Android 15 (bord à bord) la couleur demandée est ignorée et la bande restait blanche.
        // On peint le fond de la fenêtre en bleu nuit pour qu'elle se fonde dans l'app.
        try { getWindow().getDecorView().setBackgroundColor(0xFF132A66); getWindow().setStatusBarColor(0xFF132A66); } catch (Exception e) { }
    }
}
