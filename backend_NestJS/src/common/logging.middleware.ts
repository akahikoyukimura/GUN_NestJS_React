import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggingMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // 1. Interception de la Requête (Avant le contrôleur)
    console.log('========== REQUEST ==========');
    // console.log('Method:', req.method);
    // console.log('URL:', req.url);
    // console.log('Headers:', req.headers);
    console.log('Body:', req.body);
    console.log('Request cookies:', req.cookies);
    console.log('=============================');

    // Sauvegarde de la méthode originale pour pouvoir l'appeler plus tard
    const originalSend = res.send;
    let responseBody: any;

    // 2. Surcharge de res.send pour capturer le body de la réponse
    res.send = function (body) {
      responseBody = body;
      return originalSend.apply(res, arguments as any);
    };

    // 3. Écoute de l'événement 'finish' (Quand la réponse est envoyée au client)
    res.on('finish', () => {
      console.log('========== RESPONSE ==========');
      //console.log('Status:', res.statusCode);
      //console.log('Headers:', res.getHeaders());
      //console.log('Response cookies:', res.cookie);

      // Tentative de parser le body si c'est du JSON pour un affichage propre
      try {
        console.log('Response Body:', JSON.parse(responseBody));
      } catch {
        console.log('Response Body:', responseBody);
      }

      console.log('Response cookies:', res.getHeader('set-cookie'));
      console.log('==============================');
    });

    next();
  }
}
