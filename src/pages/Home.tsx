import './Home.css'

import { useState } from 'react'
import { InputComponent } from '../components/input/InputComponent'
import { CharListComponent } from '../components/char/CharListComponent'

import { searchChar, searchNextOrPrev } from '../services/ApiService'
import type { ApiResponseDTO } from '../DTOs/ApiResponseDTO'
import { PaginationComponent } from '../components/pagination/PaginationComponent'

export function Home() {
  const [name, setName] = useState('')
  const [data, setData] = useState<ApiResponseDTO | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false);

  const searchCharacter = async (page?: number) => {
    if (!name) return;

    try {
        setLoading(true)
        setError(null)
        
        const response = page
        ? await searchNextOrPrev(name, page.toString())
        : await searchChar(name);

        setData(response);

    } catch (e: any) {
        setError(e.response?.data?.message || "Erro de conexão com o servidor")
    } finally {
        setLoading(false)
    }
  }

  return (
    <div className="page">
      <header className="header">
        <InputComponent
          value={name}
          onChange={setName}
          onSubmit={() => searchCharacter()}
        />

        <PaginationComponent 
          pagination={data?.pagination}
          onNext={() => searchCharacter(data?.pagination.next!)}
          onPrev={() => searchCharacter(data?.pagination.prev!)}
        />
      </header>

      <main className="content">
        {loading && <p>Carregando...</p>}

        {!loading && error && <p>{error}</p>}
        
        {!loading && !error && data && (
          <CharListComponent charListData={data.data} />
        )}
      </main>
    </div>
  )
}