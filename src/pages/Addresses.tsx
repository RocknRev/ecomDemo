import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { addressService } from '../services/address.service'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Skeleton } from '../components/ui/Skeleton'
import { Trash2, Plus, CheckCircle } from 'lucide-react'

export default function Addresses() {
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
  })

  const queryClient = useQueryClient()
  const { data: addresses, isLoading } = useQuery({
    queryKey: ['addresses'],
    queryFn: () => addressService.getAddresses(),
  })

  const createMutation = useMutation({
    mutationFn: (data: any) => addressService.createAddress(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['addresses'] })
      setFormData({ street: '', city: '', state: '', zipCode: '', country: '' })
      setShowForm(false)
    },
  })

  const updateMutation = useMutation({
    mutationFn: (data: any) =>
      addressService.updateAddress(editingId!, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['addresses'] })
      setEditingId(null)
      setFormData({ street: '', city: '', state: '', zipCode: '', country: '' })
      setShowForm(false)
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => addressService.deleteAddress(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['addresses'] })
    },
  })

  const setDefaultMutation = useMutation({
    mutationFn: (id: number) => addressService.setDefaultAddress(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['addresses'] })
    },
  })

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (editingId) {
      updateMutation.mutate(formData)
    } else {
      createMutation.mutate(formData)
    }
  }

  const handleEdit = (address: any) => {
    setEditingId(address.id)
    setFormData({
      street: address.street,
      city: address.city,
      state: address.state,
      zipCode: address.zipCode,
      country: address.country,
    })
    setShowForm(true)
  }

  return (
    <main className="flex-1 min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-foreground">My Addresses</h1>
          <Button
            onClick={() => {
              setEditingId(null)
              setFormData({ street: '', city: '', state: '', zipCode: '', country: '' })
              setShowForm(!showForm)
            }}
            className="flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Address
          </Button>
        </div>

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="bg-card rounded-lg border border-border p-6 mb-8"
          >
            <h2 className="text-xl font-semibold mb-4 text-foreground">
              {editingId ? 'Edit Address' : 'Add New Address'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                placeholder="Street Address"
                value={formData.street}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setFormData({ ...formData, street: e.target.value })
                }
                required
              />
              <Input
                placeholder="City"
                value={formData.city}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setFormData({ ...formData, city: e.target.value })
                }
                required
              />
              <Input
                placeholder="State/Province"
                value={formData.state}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setFormData({ ...formData, state: e.target.value })
                }
                required
              />
              <Input
                placeholder="Zip/Postal Code"
                value={formData.zipCode}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setFormData({ ...formData, zipCode: e.target.value })
                }
                required
              />
              <Input
                placeholder="Country"
                value={formData.country}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setFormData({ ...formData, country: e.target.value })
                }
                required
              />
            </div>
            <div className="flex gap-2 mt-4">
              <Button type="submit">
                {editingId ? 'Update Address' : 'Add Address'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowForm(false)
                  setEditingId(null)
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        )}

        <div className="grid gap-4">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-32" />
            ))
          ) : addresses && addresses.length > 0 ? (
            addresses.map((address: any) => (
              <div
                key={address.id}
                className="bg-card rounded-lg border border-border p-4 flex justify-between items-start"
              >
                <div>
                  <p className="text-foreground font-semibold">{address.street}</p>
                  <p className="text-muted-foreground text-sm">
                    {address.city}, {address.state} {address.zipCode}
                  </p>
                  <p className="text-muted-foreground text-sm">{address.country}</p>
                  {address.isDefault && (
                    <div className="flex items-center gap-1 mt-2 text-green-600">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-sm">Default Address</span>
                    </div>
                  )}
                </div>
                <div className="flex gap-2">
                  {!address.isDefault && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setDefaultMutation.mutate(address.id)}
                    >
                      Set Default
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(address)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => deleteMutation.mutate(address.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              No addresses yet. Add one to get started!
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
