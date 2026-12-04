import {render, screen} from '@testing-library/react';
import {Layout} from '@/presentation/components/layout/Layout/Layout';
import {ProvedorTema} from '@/presentation/contexts/ContextoTema';
import {MemoryRouter} from 'react-router-dom';

function renderLayout() {
    return render(
        <ProvedorTema>
            <MemoryRouter>
                <Layout/>
            </MemoryRouter>
        </ProvedorTema>
    );
}

describe('Layout', () => {
    it('deve renderizar a marca do header', () => {
        renderLayout();

        expect(screen.getByText('Trajes a Rigor')).toBeInTheDocument();
        expect(screen.getByText('Painel administrativo')).toBeInTheDocument();
    });

    it('deve renderizar o footer', () => {
        renderLayout();

        expect(screen.getByText('Sistema de locação de trajes a rigor')).toBeInTheDocument();
    });
});
