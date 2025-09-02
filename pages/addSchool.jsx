// pages/addSchool.jsx
import { useForm } from "react-hook-form";

export default function AddSchool() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    const formData = new FormData();
    Object.keys(data).forEach(key => formData.append(key, data[key]));
    formData.append("image", data.image[0]);

    await fetch("/api/addSchool", { method: "POST", body: formData });
    alert("School added successfully!");
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add School</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <input placeholder="Name" {...register("name", { required: true })} />
        {errors.name && <p>Name required</p>}
        
        <input placeholder="Address" {...register("address", { required: true })} />
        <input placeholder="City" {...register("city", { required: true })} />
        <input placeholder="State" {...register("state", { required: true })} />
        
        <input type="number" placeholder="Contact" {...register("contact", { required: true })} />
        
        <input type="email" placeholder="Email" {...register("email_id", { required: true, pattern: /^\S+@\S+$/i })} />
        
        <input type="file" {...register("image", { required: true })} />
        
        <button type="submit" className="bg-blue-500 text-white px-4 py-2">Submit</button>
      </form>
    </div>
  );
}
