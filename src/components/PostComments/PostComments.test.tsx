import { fireEvent, render, screen } from '@testing-library/react';
import PostComment from '.';

describe('Teste para o componente PostComment', () => {
    it('Deve renderizar o componente corretamente', () => {
        render(<PostComment/>);
        expect(screen.getByText('Comentar')).toBeInTheDocument();
    });

    it('Deve inserir dois comentários', () => {
        render(<PostComment/>);

        const campo = screen.getByTestId('post-comment-textarea');
        const botao = screen.getByTestId('post-comment-button');

        fireEvent.change(campo, { target: { value: 'Primeiro comentário' } });
        fireEvent.click(botao);

        fireEvent.change(campo, { target: { value: 'Segundo comentário' } });
        fireEvent.click(botao);

        const comentarios = screen.getAllByTestId('post-comment');

        expect(comentarios).toHaveLength(2);
        expect(comentarios[0]).toHaveTextContent('Primeiro comentário');
        expect(comentarios[1]).toHaveTextContent('Segundo comentário');
    });
});
