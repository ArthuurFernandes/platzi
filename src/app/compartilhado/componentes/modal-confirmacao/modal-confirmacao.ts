import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-modal-confirmacao',
  templateUrl: './modal-confirmacao.html',
  styleUrl: './modal-confirmacao.css'
})
export class ModalConfirmacao {
  @Input() aberto = false;
  @Input() titulo = 'Confirmar ação';
  @Input() mensagem = 'Deseja continuar?';
  @Input() textoConfirmar = 'Confirmar';

  @Output() cancelar = new EventEmitter<void>();
  @Output() confirmar = new EventEmitter<void>();
}
